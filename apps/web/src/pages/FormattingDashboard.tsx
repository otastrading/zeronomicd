import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../services/api'

const FormattingDashboard = () => {
  const queryClient = useQueryClient();

  const { data: manuscripts, isLoading } = useQuery({
    queryKey: ['manuscripts'],
    queryFn: api.getManuscripts,
    refetchInterval: 1000, // Poll for status updates
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => api.uploadManuscript(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['manuscripts'] });
    }
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      uploadMutation.mutate(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Formatting Dashboard</h1>
        <p className="mt-2 text-gray-600">Upload your manuscript and convert it to standard ebook formats.</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Upload Manuscript</h2>
        <div className="flex items-center space-x-4">
          <input
            type="file"
            accept=".docx,.txt,.md"
            onChange={handleFileUpload}
            disabled={uploadMutation.isPending}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-50 file:text-indigo-700
              hover:file:bg-indigo-100"
          />
          {uploadMutation.isPending && <span className="text-indigo-600 animate-pulse">Uploading...</span>}
        </div>
        <p className="mt-2 text-xs text-gray-500">Supported formats: .docx, .txt, .md</p>
      </div>

      {/* Manuscripts List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Your Manuscripts</h2>
        </div>
        
        {isLoading ? (
          <div className="p-6 text-center text-gray-500">Loading manuscripts...</div>
        ) : manuscripts?.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No manuscripts uploaded yet.</div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {manuscripts?.map((manuscript) => (
              <li key={manuscript.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-indigo-600 truncate">{manuscript.filename}</h3>
                    <p className="text-xs text-gray-500 mt-1">Uploaded: {new Date(manuscript.uploadDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      manuscript.status === 'completed' ? 'bg-green-100 text-green-800' :
                      manuscript.status === 'converting' ? 'bg-yellow-100 text-yellow-800' :
                      manuscript.status === 'failed' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {manuscript.status.charAt(0).toUpperCase() + manuscript.status.slice(1)}
                    </span>
                    
                    {manuscript.status === 'completed' && manuscript.artifacts && (
                      <div className="flex space-x-2">
                        {manuscript.artifacts.epub && (
                          <a 
                            href={manuscript.artifacts.epub} 
                            download
                            className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded hover:bg-indigo-100"
                            onClick={(e) => e.preventDefault()} // Prevent navigation since links are fake
                          >
                            EPUB
                          </a>
                        )}
                        {manuscript.artifacts.pdf && (
                          <a 
                            href={manuscript.artifacts.pdf} 
                            download
                            className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded hover:bg-indigo-100"
                            onClick={(e) => e.preventDefault()}
                          >
                            PDF
                          </a>
                        )}
                        {manuscript.artifacts.mobi && (
                          <a 
                            href={manuscript.artifacts.mobi} 
                            download
                            className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded hover:bg-indigo-100"
                            onClick={(e) => e.preventDefault()}
                          >
                            MOBI
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default FormattingDashboard;
