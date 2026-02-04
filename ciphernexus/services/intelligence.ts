
/**
 * AWS PRIVATE INTELLIGENCE SERVICE
 * This service replaces Google Gemini with server-side OSINT processing 
 * hosted on private AWS EC2/Lambda clusters.
 */

const AWS_INTEL_ENDPOINT = 'https://intel-gateway.us-east-1.amazonaws.com/v1';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('nexus_token') || ''}`
});

export const intelligenceService = {
  /**
   * Triggers a server-side OSINT scan across AWS-hosted scrapers and indices.
   */
  analyzeThreat: async (identifier: string) => {
    try {
      const response = await fetch(`${AWS_INTEL_ENDPOINT}/osint/analyze`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ identifier })
      });

      if (!response.ok) {
        throw new Error('AWS_OSINT_GATEWAY_TIMEOUT');
      }

      return await response.json();
    } catch (error) {
      console.error('AWS Intel Node Error:', error);
      throw new Error('Private Intelligence Node is unreachable. Check AWS VPC configuration.');
    }
  },

  /**
   * Interactive terminal processing using private AWS-hosted LLM clusters.
   */
  generateTerminalResponse: async (command: string, context: string) => {
    try {
      const response = await fetch(`${AWS_INTEL_ENDPOINT}/terminal/process`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ command, context })
      });

      if (!response.ok) return "AWS_SHELL_ERROR: Connection to processing cluster lost.";
      
      const data = await response.json();
      return data.response;
    } catch (error) {
      return "LOCAL_FALLBACK: Processing offline. Node status: DISCONNECTED.";
    }
  }
};
