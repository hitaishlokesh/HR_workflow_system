export async function getAutomations() {
  const res = await fetch('/automations');
  return res.json();
}

export async function simulateWorkflow(payload: any) {
  const res = await fetch('/simulate', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return res.json();
}

