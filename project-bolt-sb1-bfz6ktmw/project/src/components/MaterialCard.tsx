import { Material, StudentProgress } from '../lib/supabase';
import { FileText, Video, BookOpen, ClipboardList, CheckCircle, Circle } from 'lucide-react';

interface MaterialCardProps {
  material: Material;
  progress?: StudentProgress;
  onToggleComplete?: (materialId: string, completed: boolean) => void;
  isStudent?: boolean;
}

export const MaterialCard = ({ material, progress, onToggleComplete, isStudent }: MaterialCardProps) => {
  const getIcon = () => {
    switch (material.type) {
      case 'video':
        return <Video className="w-6 h-6 text-red-400" />;
      case 'pdf':
        return <FileText className="w-6 h-6 text-blue-400" />;
      case 'reading':
        return <BookOpen className="w-6 h-6 text-green-400" />;
      case 'assignment':
        return <ClipboardList className="w-6 h-6 text-yellow-400" />;
      case 'quiz':
        return <ClipboardList className="w-6 h-6 text-purple-400" />;
      default:
        return <FileText className="w-6 h-6 text-gray-400" />;
    }
  };

  const getTypeLabel = () => {
    return material.type.charAt(0).toUpperCase() + material.type.slice(1);
  };

  const isCompleted = progress?.completed || false;

  const handleToggle = () => {
    if (onToggleComplete) {
      onToggleComplete(material.id, !isCompleted);
    }
  };

  const renderContent = () => {
    if (material.type === 'video' && material.content_url) {
      const videoId = extractYouTubeId(material.content_url);
      if (videoId) {
        return (
          <div className="mt-4">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}`}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        );
      }
    }

    if (material.content_url) {
      return (
        <div className="mt-4">
          <a
            href={material.content_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View {getTypeLabel()}
          </a>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div className="p-3 bg-gray-100 rounded-lg">{getIcon()}</div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-900">{material.title}</h3>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {getTypeLabel()}
              </span>
            </div>
            {material.description && (
              <p className="text-gray-600 mt-2">{material.description}</p>
            )}
            {renderContent()}
          </div>
        </div>

        {isStudent && onToggleComplete && (
          <button
            onClick={handleToggle}
            className="flex-shrink-0 ml-4 hover:scale-110 transition-transform"
          >
            {isCompleted ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <Circle className="w-8 h-8 text-gray-300" />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

const extractYouTubeId = (url: string): string | null => {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[7].length === 11 ? match[7] : null;
};
