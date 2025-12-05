import React, { useContext, useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { SelectedNodeContext } from '../../contexts/SelectedNodeContext';
import { getAutomations } from '../../api/client';
import type { Automation } from '../../types';

interface KeyValuePair {
  key: string;
  value: string;
}

export default function NodeEditPanel() {
  const { selectedNode } = useContext(SelectedNodeContext);
  const { register, handleSubmit, reset, control, watch, setValue } = useForm<any>({ 
    defaultValues: {} 
  });
  
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loadingAutomations, setLoadingAutomations] = useState(false);
  
  const selectedActionId = watch('actionId');
  const selectedAutomation = automations.find(a => a.id === selectedActionId);

  // Load automations when automated node is selected
  useEffect(() => {
    if (selectedNode?.type === 'automated') {
      setLoadingAutomations(true);
      getAutomations()
        .then((data: Automation[]) => {
          setAutomations(data);
        })
        .catch((err) => {
          console.error('Failed to load automations:', err);
          setAutomations([]);
        })
        .finally(() => {
          setLoadingAutomations(false);
        });
    }
  }, [selectedNode?.type]);

  // Reset form when selected node changes
  useEffect(() => {
    if (!selectedNode) return;
    
    const nodeData = selectedNode.data || {};
    const formData: any = { ...nodeData };
    
    // Convert metadata object to key-value pairs
    if (nodeData.metadata && typeof nodeData.metadata === 'object') {
      formData.metadataPairs = Object.entries(nodeData.metadata).map(([key, value]) => ({
        key,
        value: String(value)
      }));
    } else {
      formData.metadataPairs = [];
    }
    
    // Convert customFields object to key-value pairs
    if (nodeData.customFields && typeof nodeData.customFields === 'object') {
      formData.customFieldsPairs = Object.entries(nodeData.customFields).map(([key, value]) => ({
        key,
        value: String(value)
      }));
    } else {
      formData.customFieldsPairs = [];
    }
    
    // Initialize action params if actionId exists
    if (nodeData.actionId && nodeData.actionParams) {
      formData.actionParams = { ...nodeData.actionParams };
    }
    
    reset(formData);
  }, [selectedNode, reset]);

  // Initialize action params when action is selected
  useEffect(() => {
    if (selectedAutomation && selectedNode?.type === 'automated') {
      const currentParams = watch('actionParams') || {};
      const newParams: Record<string, string> = {};
      
      selectedAutomation.params.forEach(param => {
        newParams[param] = currentParams[param] || '';
      });
      
      setValue('actionParams', newParams);
    }
  }, [selectedAutomation, selectedNode?.type, setValue, watch]);

  if (!selectedNode) {
    return (
      <div className="panel">
        <p style={{color: '#666', fontStyle: 'italic'}}>Select a node to edit</p>
      </div>
    );
  }

  const onSubmit = (values: any) => {
    const data: any = { ...values };
    
    // Convert metadata pairs to object
    if (values.metadataPairs && Array.isArray(values.metadataPairs)) {
      const metadata: Record<string, string> = {};
      values.metadataPairs.forEach((pair: KeyValuePair) => {
        if (pair.key && pair.key.trim()) {
          metadata[pair.key.trim()] = pair.value || '';
        }
      });
      data.metadata = Object.keys(metadata).length > 0 ? metadata : undefined;
      delete data.metadataPairs;
    }
    
    // Convert customFields pairs to object
    if (values.customFieldsPairs && Array.isArray(values.customFieldsPairs)) {
      const customFields: Record<string, string> = {};
      values.customFieldsPairs.forEach((pair: KeyValuePair) => {
        if (pair.key && pair.key.trim()) {
          customFields[pair.key.trim()] = pair.value || '';
        }
      });
      data.customFields = Object.keys(customFields).length > 0 ? customFields : undefined;
      delete data.customFieldsPairs;
    }
    
    document.dispatchEvent(new CustomEvent('update-node', { 
      detail: { id: selectedNode.id, data } 
    }));
  };

  const type = selectedNode.type as string;
  const metadataPairs = watch('metadataPairs') || [];
  const customFieldsPairs = watch('customFieldsPairs') || [];

  const addKeyValuePair = (fieldName: 'metadataPairs' | 'customFieldsPairs') => {
    const currentPairs = watch(fieldName) || [];
    setValue(fieldName, [...currentPairs, { key: '', value: '' }]);
  };

  const removeKeyValuePair = (fieldName: 'metadataPairs' | 'customFieldsPairs', index: number) => {
    const currentPairs = watch(fieldName) || [];
    setValue(fieldName, currentPairs.filter((_: any, i: number) => i !== index));
  };

  const updateKeyValuePair = (
    fieldName: 'metadataPairs' | 'customFieldsPairs',
    index: number,
    field: 'key' | 'value',
    value: string
  ) => {
    const currentPairs = watch(fieldName) || [];
    const updated = [...currentPairs];
    updated[index] = { ...updated[index], [field]: value };
    setValue(fieldName, updated);
  };

  return (
    <div className="panel" style={{overflowY: 'auto', maxHeight: '100%'}}>
      <h3 style={{marginTop: 0, marginBottom: 16}}>Edit {type}</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Title - common to all nodes */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>
            {type === 'start' ? 'Start title' : 'Title'}
            {type === 'task' && <span style={{color: 'red'}}> *</span>}
          </label>
          <input 
            {...register('title', { required: type === 'task' })} 
            style={{
              width: '100%', 
              padding: '8px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: 14
            }} 
          />
        </div>

        {/* Start Node */}
        {type === 'start' && (
          <div style={{marginBottom: 16}}>
            <label style={{display: 'block', marginBottom: 8, fontWeight: 500, fontSize: 14}}>
              Metadata (key-value pairs)
            </label>
            {metadataPairs.map((pair: KeyValuePair, index: number) => (
              <div key={index} style={{display: 'flex', gap: 8, marginBottom: 8}}>
                <input
                  type="text"
                  placeholder="Key"
                  value={pair.key || ''}
                  onChange={(e) => updateKeyValuePair('metadataPairs', index, 'key', e.target.value)}
                  style={{
                    flex: 1,
                    padding: '6px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: 14
                  }}
                />
                <input
                  type="text"
                  placeholder="Value"
                  value={pair.value || ''}
                  onChange={(e) => updateKeyValuePair('metadataPairs', index, 'value', e.target.value)}
                  style={{
                    flex: 1,
                    padding: '6px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: 14
                  }}
                />
                <button
                  type="button"
                  onClick={() => removeKeyValuePair('metadataPairs', index)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addKeyValuePair('metadataPairs')}
              style={{
                padding: '6px 12px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: 13
              }}
            >
              + Add metadata
            </button>
          </div>
        )}

        {/* Task Node */}
        {type === 'task' && (
          <>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Description</label>
              <textarea 
                {...register('description')} 
                rows={3}
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14,
                  fontFamily: 'inherit'
                }} 
              />
            </div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Assignee</label>
              <input 
                {...register('assignee')} 
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14
                }} 
              />
            </div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Due date</label>
              <input 
                type="date"
                {...register('dueDate')} 
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14
                }} 
              />
            </div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 8, fontWeight: 500, fontSize: 14}}>
                Custom fields (key-value pairs)
              </label>
              {customFieldsPairs.map((pair: KeyValuePair, index: number) => (
                <div key={index} style={{display: 'flex', gap: 8, marginBottom: 8}}>
                  <input
                    type="text"
                    placeholder="Key"
                    value={pair.key || ''}
                    onChange={(e) => updateKeyValuePair('customFieldsPairs', index, 'key', e.target.value)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: 14
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    value={pair.value || ''}
                    onChange={(e) => updateKeyValuePair('customFieldsPairs', index, 'value', e.target.value)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: 14
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => removeKeyValuePair('customFieldsPairs', index)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addKeyValuePair('customFieldsPairs')}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: 13
                }}
              >
                + Add custom field
              </button>
            </div>
          </>
        )}

        {/* Approval Node */}
        {type === 'approval' && (
          <>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Approver role</label>
              <input 
                {...register('approverRole')} 
                placeholder="e.g., Manager, HRBP, Director"
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14
                }} 
              />
            </div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Auto-approve threshold</label>
              <input 
                type="number" 
                {...register('autoApproveThreshold', { valueAsNumber: true })} 
                placeholder="Number"
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14
                }} 
              />
            </div>
          </>
        )}

        {/* Automated Step Node */}
        {type === 'automated' && (
          <>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>Choose an action</label>
              {loadingAutomations ? (
                <div style={{padding: '8px', color: '#666', fontSize: 14}}>Loading actions...</div>
              ) : (
                <Controller
                  name="actionId"
                  control={control}
                  render={({ field }) => (
                    <select 
                      {...field}
                      style={{
                        width: '100%', 
                        padding: '8px', 
                        border: '1px solid #ddd', 
                        borderRadius: '4px',
                        fontSize: 14,
                        backgroundColor: 'white'
                      }}
                    >
                      <option value="">Select an action...</option>
                      {automations.map(automation => (
                        <option key={automation.id} value={automation.id}>
                          {automation.label}
                        </option>
                      ))}
                    </select>
                  )}
                />
              )}
            </div>

            {selectedAutomation && selectedAutomation.params.length > 0 && (
              <div style={{marginBottom: 16}}>
                <label style={{display: 'block', marginBottom: 8, fontWeight: 500, fontSize: 14}}>
                  Action parameters
                </label>
                {selectedAutomation.params.map((param) => (
                  <div key={param} style={{marginBottom: 12}}>
                    <label style={{display: 'block', marginBottom: 4, fontSize: 13, color: '#555'}}>
                      {param.charAt(0).toUpperCase() + param.slice(1)}
                    </label>
                    <Controller
                      name={`actionParams.${param}`}
                      control={control}
                      defaultValue=""
                      render={({ field }) => (
                        <input
                          {...field}
                          placeholder={`Enter ${param}`}
                          style={{
                            width: '100%', 
                            padding: '8px', 
                            border: '1px solid #ddd', 
                            borderRadius: '4px',
                            fontSize: 14
                          }}
                        />
                      )}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* End Node */}
        {type === 'end' && (
          <>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', marginBottom: 6, fontWeight: 500, fontSize: 14}}>End message</label>
              <input 
                {...register('endMessage')} 
                placeholder="Workflow completed"
                style={{
                  width: '100%', 
                  padding: '8px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  fontSize: 14
                }} 
              />
            </div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}>
                <Controller
                  name="summary"
                  control={control}
                  defaultValue={false}
                  render={({ field }) => (
                    <input 
                      type="checkbox" 
                      {...field}
                      checked={field.value || false}
                      style={{cursor: 'pointer', width: 18, height: 18}}
                    />
                  )}
                />
                <span style={{fontWeight: 500, fontSize: 14}}>Summary flag</span>
              </label>
            </div>
          </>
        )}

        <div style={{marginTop: 20, paddingTop: 16, borderTop: '1px solid #eee'}}>
          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: 14
            }}
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
