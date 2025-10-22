import { useState, useEffect } from 'react';
import { supabase, Phase, Week, Material, Profile } from '../lib/supabase';
import { UploadForm } from '../components/UploadForm';
import { Plus, Trash2, Users } from 'lucide-react';

export const AdminDashboard = () => {
  const [phases, setPhases] = useState<Phase[]>([]);
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [students, setStudents] = useState<Profile[]>([]);
  const [showForm, setShowForm] = useState<{
    type: 'phase' | 'week' | 'material' | null;
    phaseId?: string;
    weekId?: string;
  }>({ type: null });
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null);
  const [selectedWeek, setSelectedWeek] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [phasesRes, weeksRes, materialsRes, studentsRes] = await Promise.all([
        supabase.from('phases').select('*').order('order_index'),
        supabase.from('weeks').select('*').order('order_index'),
        supabase.from('materials').select('*').order('order_index'),
        supabase.from('profiles').select('*').eq('role', 'student'),
      ]);

      if (phasesRes.data) setPhases(phasesRes.data);
      if (weeksRes.data) setWeeks(weeksRes.data);
      if (materialsRes.data) setMaterials(materialsRes.data);
      if (studentsRes.data) setStudents(studentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPhase = async (data: any) => {
    try {
      const { error } = await supabase.from('phases').insert({
        title: data.title,
        description: data.description,
        order_index: parseInt(data.order_index),
      });

      if (error) throw error;
      await fetchData();
      setShowForm({ type: null });
    } catch (error) {
      console.error('Error adding phase:', error);
      alert('Error adding phase');
    }
  };

  const handleAddWeek = async (data: any) => {
    if (!selectedPhase) return;

    try {
      const { error } = await supabase.from('weeks').insert({
        phase_id: selectedPhase,
        title: data.title,
        description: data.description,
        order_index: parseInt(data.order_index),
      });

      if (error) throw error;
      await fetchData();
      setShowForm({ type: null });
    } catch (error) {
      console.error('Error adding week:', error);
      alert('Error adding week');
    }
  };

  const handleAddMaterial = async (data: any) => {
    if (!selectedWeek) return;

    try {
      const { error } = await supabase.from('materials').insert({
        week_id: selectedWeek,
        title: data.title,
        description: data.description,
        type: data.type,
        content_url: data.content_url,
        order_index: parseInt(data.order_index),
      });

      if (error) throw error;
      await fetchData();
      setShowForm({ type: null });
    } catch (error) {
      console.error('Error adding material:', error);
      alert('Error adding material');
    }
  };

  const handleDelete = async (type: 'phase' | 'week' | 'material', id: string) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;

    try {
      const table = type === 'phase' ? 'phases' : type === 'week' ? 'weeks' : 'materials';
      const { error } = await supabase.from(table).delete().eq('id', id);

      if (error) throw error;
      await fetchData();
    } catch (error) {
      console.error(`Error deleting ${type}:`, error);
      alert(`Error deleting ${type}`);
    }
  };

  const handleDeleteStudent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
      const { error } = await supabase.from('profiles').delete().eq('id', id);

      if (error) throw error;
      await fetchData();
    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Error deleting student');
    }
  };

  const getWeeksForPhase = (phaseId: string) => {
    return weeks.filter(week => week.phase_id === phaseId);
  };

  const getMaterialsForWeek = (weekId: string) => {
    return materials.filter(material => material.week_id === weekId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage bootcamp content and students</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Phases</h2>
                <button
                  onClick={() => setShowForm({ type: 'phase' })}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Phase</span>
                </button>
              </div>

              <div className="space-y-4">
                {phases.map(phase => (
                  <div key={phase.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{phase.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{phase.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setSelectedPhase(phase.id);
                            setShowForm({ type: 'week', phaseId: phase.id });
                          }}
                          className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Add Week
                        </button>
                        <button
                          onClick={() => handleDelete('phase', phase.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="ml-4 space-y-3">
                      {getWeeksForPhase(phase.id).map(week => (
                        <div key={week.id} className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{week.title}</h4>
                              <p className="text-gray-600 text-sm">{week.description}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedWeek(week.id);
                                  setShowForm({ type: 'material', weekId: week.id });
                                }}
                                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                              >
                                Add Material
                              </button>
                              <button
                                onClick={() => handleDelete('week', week.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="ml-4 space-y-2">
                            {getMaterialsForWeek(week.id).map(material => (
                              <div
                                key={material.id}
                                className="flex items-center justify-between bg-white rounded p-2"
                              >
                                <div>
                                  <span className="font-medium text-gray-900 text-sm">
                                    {material.title}
                                  </span>
                                  <span className="ml-2 px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded">
                                    {material.type}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleDelete('material', material.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Users className="w-6 h-6 text-gray-700" />
              <h2 className="text-2xl font-bold text-gray-900">Students</h2>
            </div>

            <div className="space-y-3">
              {students.map(student => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div>
                    <div className="font-medium text-gray-900">{student.full_name}</div>
                    <div className="text-sm text-gray-600">{student.email}</div>
                  </div>
                  <button
                    onClick={() => handleDeleteStudent(student.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showForm.type && (
        <UploadForm
          type={showForm.type}
          phaseId={showForm.phaseId}
          weekId={showForm.weekId}
          onSubmit={
            showForm.type === 'phase'
              ? handleAddPhase
              : showForm.type === 'week'
              ? handleAddWeek
              : handleAddMaterial
          }
          onCancel={() => setShowForm({ type: null })}
        />
      )}
    </div>
  );
};
