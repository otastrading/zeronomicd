import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { api } from '../services/api'
import { CoverTemplate, CoverDesign } from '@project/shared'

const CoverStudio = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<CoverTemplate | null>(null);
  const [prompt, setPrompt] = useState('');
  const [generatedCover, setGeneratedCover] = useState<CoverDesign | null>(null);

  const { data: templates, isLoading: loadingTemplates } = useQuery({
    queryKey: ['templates'],
    queryFn: api.getTemplates
  });

  const generateMutation = useMutation({
    mutationFn: (variables: { templateId: string, prompt: string }) => 
      api.generateCover(variables.templateId, variables.prompt),
    onSuccess: (data) => {
      setGeneratedCover(data);
    }
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => api.uploadCover(file),
    onSuccess: (data) => {
      setGeneratedCover(data);
      setSelectedTemplate(null);
      setPrompt('');
    }
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTemplate && prompt) {
      generateMutation.mutate({ templateId: selectedTemplate.id, prompt });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadMutation.mutate(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cover Studio</h1>
        <p className="mt-2 text-gray-600">Design your book cover using AI templates or upload your own.</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Upload Custom Cover</h2>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          disabled={uploadMutation.isPending}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-indigo-50 file:text-indigo-700
            hover:file:bg-indigo-100"
        />
        {uploadMutation.isPending && <p className="mt-2 text-sm text-gray-500">Uploading...</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Templates & Prompt */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">1. Select a Template</h2>
            {loadingTemplates ? (
              <div className="text-gray-500">Loading templates...</div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {templates?.map((template) => (
                  <div 
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`cursor-pointer rounded-lg border-2 overflow-hidden transition-all ${
                      selectedTemplate?.id === template.id ? 'border-indigo-600 ring-2 ring-indigo-200' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={template.thumbnailUrl} alt={template.name} className="w-full h-32 object-cover" />
                    <div className="p-2 text-sm font-medium text-center">{template.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">2. Enter AI Prompt</h2>
            <form onSubmit={handleGenerate}>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your cover concept (e.g., 'A dragon flying over a futuristic city at sunset')"
                className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                rows={4}
                disabled={!selectedTemplate || generateMutation.isPending}
              />
              <button
                type="submit"
                disabled={!selectedTemplate || !prompt || generateMutation.isPending}
                className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {generateMutation.isPending ? 'Generating...' : 'Generate Cover'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center justify-center min-h-[400px]">
          <h2 className="text-lg font-medium text-gray-900 mb-4 w-full">Preview</h2>
          {generatedCover ? (
            <div className="text-center">
              <img 
                src={generatedCover.imageUrl} 
                alt="Generated Cover" 
                className="max-w-full max-h-[500px] rounded shadow-lg mx-auto" 
              />
              <p className="mt-4 text-green-600 font-medium">Cover Generated Successfully!</p>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <div className="mx-auto h-48 w-32 border-2 border-dashed border-gray-300 rounded flex items-center justify-center mb-2">
                <span>No Preview</span>
              </div>
              <p>Select a template and generate a cover to see it here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoverStudio;
