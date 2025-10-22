import { useState, useEffect } from 'react';
import { supabase, Phase, Week, Material, StudentProgress } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from '../components/Sidebar';
import { MaterialCard } from '../components/MaterialCard';
import { Award, TrendingUp } from 'lucide-react';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const [phases, setPhases] = useState<Phase[]>([]);
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [progress, setProgress] = useState<StudentProgress[]>([]);
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(null);
  const [selectedWeekId, setSelectedWeekId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [phasesRes, weeksRes, materialsRes, progressRes] = await Promise.all([
        supabase.from('phases').select('*').order('order_index'),
        supabase.from('weeks').select('*').order('order_index'),
        supabase.from('materials').select('*').order('order_index'),
        user
          ? supabase.from('student_progress').select('*').eq('user_id', user.id)
          : Promise.resolve({ data: [] }),
      ]);

      if (phasesRes.data) {
        setPhases(phasesRes.data);
        if (phasesRes.data.length > 0 && !selectedPhaseId) {
          setSelectedPhaseId(phasesRes.data[0].id);
        }
      }
      if (weeksRes.data) setWeeks(weeksRes.data);
      if (materialsRes.data) setMaterials(materialsRes.data);
      if (progressRes.data) setProgress(progressRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (materialId: string, completed: boolean) => {
    if (!user) return;

    try {
      const existing = progress.find(p => p.material_id === materialId);

      if (existing) {
        const { error } = await supabase
          .from('student_progress')
          .update({
            completed,
            completed_at: completed ? new Date().toISOString() : null,
          })
          .eq('id', existing.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('student_progress').insert({
          user_id: user.id,
          material_id: materialId,
          completed,
          completed_at: completed ? new Date().toISOString() : null,
        });

        if (error) throw error;
      }

      await fetchData();
    } catch (error) {
      console.error('Error updating progress:', error);
      alert('Error updating progress');
    }
  };

  const getMaterialsForWeek = (weekId: string) => {
    return materials.filter(material => material.week_id === weekId);
  };

  const getProgressForMaterial = (materialId: string) => {
    return progress.find(p => p.material_id === materialId);
  };

  const calculateProgress = () => {
    if (materials.length === 0) return 0;
    const completed = progress.filter(p => p.completed).length;
    return Math.round((completed / materials.length) * 100);
  };

  const selectedWeek = weeks.find(w => w.id === selectedWeekId);
  const selectedPhase = phases.find(p => p.id === selectedPhaseId);
  const weekMaterials = selectedWeekId ? getMaterialsForWeek(selectedWeekId) : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
      <Sidebar
        phases={phases}
        weeks={weeks}
        selectedPhaseId={selectedPhaseId}
        selectedWeekId={selectedWeekId}
        onPhaseSelect={setSelectedPhaseId}
        onWeekSelect={setSelectedWeekId}
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg p-8 text-white mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">My Learning Journey</h1>
                <p className="text-blue-100">Track your progress and master web development</p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="flex items-center space-x-2 mb-1">
                    <TrendingUp className="w-6 h-6" />
                    <div className="text-3xl font-bold">{calculateProgress()}%</div>
                  </div>
                  <div className="text-sm text-blue-100">Overall Progress</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center space-x-2 mb-1">
                    <Award className="w-6 h-6" />
                    <div className="text-3xl font-bold">
                      {progress.filter(p => p.completed).length}
                    </div>
                  </div>
                  <div className="text-sm text-blue-100">Completed</div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="bg-white bg-opacity-20 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${calculateProgress()}%` }}
                />
              </div>
            </div>
          </div>

          {selectedWeek ? (
            <div>
              <div className="mb-6">
                <div className="text-sm text-gray-600 mb-2">{selectedPhase?.title}</div>
                <h2 className="text-3xl font-bold text-gray-900">{selectedWeek.title}</h2>
                {selectedWeek.description && (
                  <p className="text-gray-600 mt-2">{selectedWeek.description}</p>
                )}
              </div>

              <div className="space-y-6">
                {weekMaterials.length > 0 ? (
                  weekMaterials.map(material => (
                    <MaterialCard
                      key={material.id}
                      material={material}
                      progress={getProgressForMaterial(material.id)}
                      onToggleComplete={handleToggleComplete}
                      isStudent={true}
                    />
                  ))
                ) : (
                  <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <p className="text-gray-600">No materials available for this week yet.</p>
                  </div>
                )}
              </div>
            </div>
          ) : selectedPhaseId ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {selectedPhase?.title}
              </h2>
              <p className="text-gray-600 mb-8">{selectedPhase?.description}</p>
              <p className="text-gray-500">
                Select a week from the sidebar to start learning
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Award className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to DevBootcamp!
              </h2>
              <p className="text-gray-600">
                Select a phase from the sidebar to begin your journey
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
