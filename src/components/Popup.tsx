import React, { useState, useEffect } from 'react';

interface HighlightedData {
  text: string;
  timestamp: string;
  pageUrl: string;
  pageTitle: string;
  analysis?: string;
}

const Popup: React.FC = () => {
  const [highlightedData, setHighlightedData] = useState<HighlightedData | null>(null);
  const [history, setHistory] = useState<HighlightedData[]>([]);
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [pasteText, setPasteText] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  useEffect(() => {
    loadHighlightedText();
    loadHistory();
    loadApiKey();
  }, []);

  const loadApiKey = () => {
    chrome.storage.local.get(['geminiApiKey'], (result) => {
      if (result.geminiApiKey) {
        setApiKey(result.geminiApiKey as string);
      }
    });
  };

  const saveApiKey = () => {
    chrome.storage.local.set({ geminiApiKey: apiKey });
    setShowApiKeyInput(false);
    alert('API Key saved!');
  };

  const loadHighlightedText = () => {
    chrome.storage.local.get(['highlightedText', 'timestamp', 'pageUrl', 'pageTitle', 'analysis'], (result) => {
      if (result.highlightedText) {
        setHighlightedData({
          text: result.highlightedText as string,
          timestamp: (result.timestamp as string) || new Date().toISOString(),
          pageUrl: (result.pageUrl as string) || '',
          pageTitle: (result.pageTitle as string) || 'Unknown Page',
          analysis: result.analysis as string | undefined
        });
      }
    });
  };

  const loadHistory = () => {
    chrome.storage.local.get(['highlightHistory'], (result) => {
      if (result.highlightHistory) {
        setHistory(result.highlightHistory as HighlightedData[]);
      }
    });
  };

  const analyzeText = async () => {
    if (!highlightedData || !apiKey) {
      alert('Please set your API key first!');
      setShowApiKeyInput(true);
      return;
    }

    setIsAnalyzing(true);

    try {
      const prompt = `What is specifically going on in this passage. Identify some key concepts

Passage:
"${highlightedData.text}"

Keep your analysis concise but insightful (2-3 paragraphs total).`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }]
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
      }

      const data = await response.json();
      const analysis = data.candidates[0].content.parts[0].text;

      const updatedData = { ...highlightedData, analysis };
      setHighlightedData(updatedData);
      
      chrome.storage.local.set({ analysis });

    } catch (error) {
      console.error('Analysis error:', error);
      alert(`Error analyzing text: ${error instanceof Error ? error.message : 'Unknown error'}\n\nCheck your API key and try again.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveToHistory = () => {
    if (highlightedData) {
      const newHistory = [highlightedData, ...history].slice(0, 20);
      chrome.storage.local.set({ highlightHistory: newHistory });
      setHistory(newHistory);
      alert('Saved to history!');
    }
  };

  const clearCurrent = () => {
    chrome.storage.local.remove(['highlightedText', 'timestamp', 'pageUrl', 'pageTitle', 'analysis']);
    setHighlightedData(null);
  };

  const handlePasteSubmit = () => {
    if (pasteText.trim()) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const currentTab = tabs[0];
        const newData = {
          text: pasteText.trim(),
          timestamp: new Date().toISOString(),
          pageUrl: currentTab?.url || '',
          pageTitle: currentTab?.title || 'Pasted Text'
        };
        
        chrome.storage.local.set({
          highlightedText: newData.text,
          timestamp: newData.timestamp,
          pageUrl: newData.pageUrl,
          pageTitle: newData.pageTitle
        });
        
        setHighlightedData(newData);
        setPasteText('');
      });
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div style={{ width: '450px', minHeight: '300px', maxHeight: '600px', padding: '16px', fontFamily: 'system-ui', overflowY: 'auto' }}>
      <div style={{ borderBottom: '2px solid #e5e7eb', marginBottom: '16px', paddingBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
              📜 Classics Reader
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#6b7280' }}>
              Samurai & Greek Literature Assistant
            </p>
          </div>
          <button
            onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            style={{
              padding: '6px 10px',
              fontSize: '11px',
              backgroundColor: apiKey ? '#10b981' : '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {apiKey ? '🔑 ✓' : '🔑 Set Key'}
          </button>
        </div>
      </div>

      {showApiKeyInput && (
        <div style={{ 
          padding: '12px',
          backgroundColor: '#e0f2fe',
          borderRadius: '6px',
          marginBottom: '12px',
          border: '1px solid #7dd3fc'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#0c4a6e', marginBottom: '8px' }}>
            🔑 Enter Google Gemini API Key
          </div>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIza..."
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '12px',
              borderRadius: '4px',
              border: '1px solid #cbd5e1',
              marginBottom: '8px'
            }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={saveApiKey}
              style={{
                flex: 1,
                padding: '6px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Save Key
            </button>
            <button
              onClick={() => setShowApiKeyInput(false)}
              style={{
                flex: 1,
                padding: '6px',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Cancel
            </button>
          </div>
          <div style={{ fontSize: '10px', color: '#075985', marginTop: '8px' }}>
            Get free API key at: <strong>aistudio.google.com/app/apikey</strong><br/>
            Free tier: 15 requests/min, 1500/day
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={() => setActiveTab('current')}
          style={{
            flex: 1,
            padding: '8px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: activeTab === 'current' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'current' ? 'white' : '#4b5563',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Current Selection
        </button>
        <button
          onClick={() => setActiveTab('history')}
          style={{
            flex: 1,
            padding: '8px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: activeTab === 'history' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'history' ? 'white' : '#4b5563',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          History ({history.length})
        </button>
      </div>

      {activeTab === 'current' && (
        <div>
          {highlightedData ? (
            <div>
              <div style={{ 
                padding: '12px', 
                backgroundColor: '#f9fafb', 
                borderRadius: '8px',
                marginBottom: '12px'
              }}>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                  <strong>From:</strong> {highlightedData.pageTitle}
                </div>
                <div style={{ 
                  fontSize: '14px', 
                  lineHeight: '1.6',
                  color: '#1f2937',
                  maxHeight: '150px',
                  overflowY: 'auto',
                  padding: '8px',
                  backgroundColor: 'white',
                  borderRadius: '4px',
                  border: '1px solid #e5e7eb'
                }}>
                  {highlightedData.text}
                </div>
                <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '8px' }}>
                  {formatTimestamp(highlightedData.timestamp)}
                </div>
              </div>

              {/* AI Analysis Section */}
              {highlightedData.analysis ? (
                <div style={{
                  padding: '12px',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  border: '1px solid #bae6fd'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#0c4a6e' }}>
                      🤖 AI Analysis (Gemini)
                    </div>
                    <button
                      onClick={analyzeText}
                      disabled={isAnalyzing}
                      style={{
                        padding: '4px 8px',
                        fontSize: '10px',
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      ↻ Re-analyze
                    </button>
                  </div>
                  <div style={{
                    fontSize: '13px',
                    lineHeight: '1.6',
                    color: '#1e293b',
                    maxHeight: '250px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {highlightedData.analysis}
                  </div>
                </div>
              ) : (
                <button
                  onClick={analyzeText}
                  disabled={isAnalyzing || !apiKey}
                  style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: isAnalyzing ? '#cbd5e1' : '#8b5cf6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: isAnalyzing || !apiKey ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '12px'
                  }}
                >
                  {isAnalyzing ? '⏳ Analyzing with Gemini...' : '🤖 Analyze with AI'}
                </button>
              )}

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={saveToHistory}
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  💾 Save
                </button>
                <button
                  onClick={clearCurrent}
                  style={{
                    flex: 1,
                    padding: '10px',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  🗑️ Clear
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ 
                textAlign: 'center', 
                padding: '24px 16px 16px',
                color: '#6b7280'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>📖</div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>
                  <strong>No text selected yet</strong><br/>
                  Highlight any text on a webpage to get started
                </p>
              </div>

              <div style={{ 
                padding: '12px',
                backgroundColor: '#f0f9ff',
                borderRadius: '6px',
                border: '1px solid #bae6fd'
              }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#0c4a6e', marginBottom: '8px' }}>
                  📄 Working with PDFs?
                </div>
                <textarea
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder="Copy text from PDF and paste here..."
                  style={{
                    width: '100%',
                    minHeight: '80px',
                    padding: '8px',
                    fontSize: '13px',
                    borderRadius: '4px',
                    border: '1px solid #cbd5e1',
                    fontFamily: 'system-ui',
                    resize: 'vertical',
                    marginBottom: '8px'
                  }}
                />
                <button
                  onClick={handlePasteSubmit}
                  disabled={!pasteText.trim()}
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: pasteText.trim() ? '#0ea5e9' : '#cbd5e1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: pasteText.trim() ? 'pointer' : 'not-allowed',
                    fontSize: '13px',
                    fontWeight: '500'
                  }}
                >
                  📋 Add Pasted Text
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {history.length > 0 ? (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {history.map((item, index) => (
                <div 
                  key={index}
                  style={{
                    padding: '12px',
                    marginBottom: '8px',
                    backgroundColor: '#f9fafb',
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    chrome.storage.local.set({
                      highlightedText: item.text,
                      timestamp: item.timestamp,
                      pageUrl: item.pageUrl,
                      pageTitle: item.pageTitle,
                      analysis: item.analysis
                    });
                    setHighlightedData(item);
                    setActiveTab('current');
                  }}
                >
                  <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px' }}>
                    {item.pageTitle}
                  </div>
                  <div style={{ 
                    fontSize: '13px', 
                    color: '#1f2937',
                    maxHeight: '60px',
                    overflowY: 'auto',
                    lineHeight: '1.4'
                  }}>
                    {item.text.substring(0, 150)}
                    {item.text.length > 150 ? '...' : ''}
                  </div>
                  {item.analysis && (
                    <div style={{ fontSize: '11px', color: '#3b82f6', marginTop: '4px' }}>
                      ✓ Has AI analysis
                    </div>
                  )}
                  <div style={{ fontSize: '10px', color: '#9ca3af', marginTop: '4px' }}>
                    {formatTimestamp(item.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '32px 16px',
              color: '#6b7280'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📚</div>
              <p style={{ margin: 0, fontSize: '14px' }}>
                No saved highlights yet.<br/>
                Save selections from the Current tab!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Popup;
