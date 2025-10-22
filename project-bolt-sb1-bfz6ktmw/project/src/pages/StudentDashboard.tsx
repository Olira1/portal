import { useState } from 'react';
import { Award, TrendingUp, BookOpen, Video, FileText, CheckSquare, Clock } from 'lucide-react';

interface Phase {
  id: string;
  title: string;
  description: string;
  order_index: number;
}

interface Week {
  id: string;
  phase_id: string;
  title: string;
  description: string;
  order_index: number;
}

interface Material {
  id: string;
  week_id: string;
  title: string;
  type: 'video' | 'pdf' | 'reading' | 'assignment' | 'quiz';
  content_url: string;
  description: string;
  order_index: number;
}

export const StudentDashboard = () => {
  const [phases] = useState<Phase[]>([
    {
      id: '1',
      title: 'Phase 1: HTML & CSS',
      description: 'Learn the fundamentals of web development',
      order_index: 1
    },
    {
      id: '2',
      title: 'Phase 2: JavaScript',
      description: 'Master JavaScript programming',
      order_index: 2
    },
    {
      id: '3',
      title: 'Phase 3: Final Project',
      description: 'Build a complete web application',
      order_index: 3
    }
  ]);

  const [weeks] = useState<Week[]>([
    {
      id: '1',
      phase_id: '1',
      title: 'Week 1: HTML Basics',
      description: 'Introduction to HTML structure and elements',
      order_index: 1
    },
    {
      id: '2',
      phase_id: '1',
      title: 'Week 2: CSS Styling',
      description: 'Learn CSS selectors and styling',
      order_index: 2
    },
    {
      id: '3',
      phase_id: '2',
      title: 'Week 3: JavaScript Fundamentals',
      description: 'Variables, functions, and control structures',
      order_index: 3
    }
  ]);

  const [materials] = useState<Material[]>([
    {
      id: '1',
      week_id: '1',
      title: 'HTML Introduction Video',
      type: 'video',
      content_url: 'https://example.com/video1',
      description: 'Learn the basics of HTML',
      order_index: 1
    },
    {
      id: '2',
      week_id: '1',
      title: 'HTML Elements Reading',
      type: 'reading',
      content_url: 'https://example.com/reading1',
      description: 'Comprehensive guide to HTML elements',
      order_index: 2
    },
    {
      id: '3',
      week_id: '1',
      title: 'HTML Assignment',
      type: 'assignment',
      content_url: 'https://example.com/assignment1',
      description: 'Build your first HTML page',
      order_index: 3
    },
    {
      id: '4',
      week_id: '2',
      title: 'CSS Basics Video',
      type: 'video',
      content_url: 'https://example.com/video2',
      description: 'Introduction to CSS styling',
      order_index: 1
    }
  ]);

  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('1');
  const [selectedWeekId, setSelectedWeekId] = useState<string>('1');

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'pdf': return <FileText className="w-5 h-5" />;
      case 'reading': return <BookOpen className="w-5 h-5" />;
      case 'assignment': return <CheckSquare className="w-5 h-5" />;
      case 'quiz': return <CheckSquare className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getMaterialColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-600';
      case 'pdf': return 'bg-blue-100 text-blue-600';
      case 'reading': return 'bg-green-100 text-green-600';
      case 'assignment': return 'bg-yellow-100 text-yellow-600';
      case 'quiz': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const filteredWeeks = weeks.filter(week => week.phase_id === selectedPhaseId);
  const filteredMaterials = materials.filter(material => material.week_id === selectedWeekId);

  const completedMaterials = 0; // Demo data
  const totalMaterials = materials.length;
  const progressPercentage = totalMaterials > 0 ? (completedMaterials / totalMaterials) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Track your learning progress and access course materials</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Progress</p>
                <p className="text-2xl font-bold text-gray-900">{Math.round(progressPercentage)}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckSquare className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedMaterials}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Remaining</p>
                <p className="text-2xl font-bold text-gray-900">{totalMaterials - completedMaterials}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Phase Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Phases</h2>
              </div>
              <div className="p-6">
                <div className="space-y-2">
                  {phases.map((phase) => (
                    <button
                      key={phase.id}
                      onClick={() => {
                        setSelectedPhaseId(phase.id);
                        const firstWeek = weeks.find(w => w.phase_id === phase.id);
                        if (firstWeek) setSelectedWeekId(firstWeek.id);
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedPhaseId === phase.id
                          ? 'bg-blue-50 border border-blue-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <h3 className="font-medium text-gray-900">{phase.title}</h3>
                      <p className="text-sm text-gray-600">{phase.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Week Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Weeks</h2>
              </div>
              <div className="p-6">
                <div className="space-y-2">
                  {filteredWeeks.map((week) => (
                    <button
                      key={week.id}
                      onClick={() => setSelectedWeekId(week.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedWeekId === week.id
                          ? 'bg-green-50 border border-green-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <h3 className="font-medium text-gray-900">{week.title}</h3>
                      <p className="text-sm text-gray-600">{week.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Materials */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Materials</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {filteredMaterials.map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="text-gray-600">
                          {getMaterialIcon(material.type)}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{material.title}</h3>
                          <p className="text-sm text-gray-600">{material.description}</p>
                          <span className={`inline-block px-2 py-1 text-xs rounded mt-1 ${getMaterialColor(material.type)}`}>
                            {material.type}
                          </span>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Start
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-green-900">Demo Mode</h3>
              <p className="text-green-700">
                This is a demo version of the student dashboard. To enable full functionality with progress tracking, 
                set up Supabase authentication and database.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};