import { useState } from 'react';
import { Plus, Trash2, Users, BookOpen, Video, FileText, CheckSquare } from 'lucide-react';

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

export const AdminDashboard = () => {
  const [phases, setPhases] = useState<Phase[]>([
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

  const [weeks, setWeeks] = useState<Week[]>([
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
    }
  ]);

  const [materials, setMaterials] = useState<Material[]>([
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
    }
  ]);

  const [showForm, setShowForm] = useState<{
    type: 'phase' | 'week' | 'material' | null;
    phaseId?: string;
    weekId?: string;
  }>({ type: null });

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your DevBootcamp content and students</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Phases</p>
                <p className="text-2xl font-bold text-gray-900">{phases.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Weeks</p>
                <p className="text-2xl font-bold text-gray-900">{weeks.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <FileText className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Materials</p>
                <p className="text-2xl font-bold text-gray-900">{materials.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Students</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Phases */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Phases</h2>
                <button
                  onClick={() => setShowForm({ type: 'phase' })}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Phase</span>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {phases.map((phase) => (
                  <div key={phase.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">{phase.title}</h3>
                      <p className="text-sm text-gray-600">{phase.description}</p>
                    </div>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Materials */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Materials</h2>
                <button
                  onClick={() => setShowForm({ type: 'material' })}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Material</span>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {materials.map((material) => (
                  <div key={material.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="text-gray-600">
                        {getMaterialIcon(material.type)}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{material.title}</h3>
                        <p className="text-sm text-gray-600">{material.description}</p>
                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded mt-1">
                          {material.type}
                        </span>
                      </div>
                    </div>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-blue-900">Demo Mode</h3>
              <p className="text-blue-700">
                This is a demo version of the admin dashboard. To enable full functionality, 
                set up Supabase authentication and database.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};