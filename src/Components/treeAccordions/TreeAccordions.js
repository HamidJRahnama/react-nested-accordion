import React from 'react';
import { Accordion, ProgressBar } from 'react-bootstrap';
import "./TreeAccordion.css";

const AccordionNode = ({
    nodeId,
    nodeData,
    level = 0,
    labelField = 'node_content',
    childrenField = 'children',
    resultField = 'result',
    resultCountsField = 'resultCounts',
    possibleOptions = [],
    possibleOptionsColorMap = {},
    renderExtra = null,
    onNodeClick = null
}) => {
    const hasChildren = nodeData[childrenField] && Object.keys(nodeData[childrenField]).length > 0;

    const getResultLabel = (resultId) => {
        const option = possibleOptions.find(opt => opt.id === resultId);
        return option ? option.label : resultId;
    };

const totalCount = nodeData[resultCountsField]
  ? Object.entries(nodeData[resultCountsField])
      .filter(([key]) => key !== 'to_do')  // حذف to_do
      .reduce((acc, [, val]) => acc + val, 0)
  : 0;


    const handleClick = () => {
        if (onNodeClick) onNodeClick(nodeData);
    };

    if (!hasChildren) {
        return (
            <div
                onClick={handleClick}
                className="d-flex justify-content-between align-items-center"
                style={{
                    margin: "10px 20px",
                    border: '1px solid rgba(0, 0, 0, 0.2)',
                    borderRadius: '6px',
                    padding: '12px',
                    backgroundColor: '#fff',
                    color: '#000',
                    marginBottom: '10px',
                    cursor: onNodeClick ? 'pointer' : 'default'
                }}
            >
                <span className='fw-semibold'>{nodeData[labelField]}</span>
                <div className="d-flex align-items-center" style={{ gap: '0.5rem' }}>
                    {nodeData[resultField] && (
                        <span
                            className="fw-semibold p-2 rounded text-nowrap"
                            style={{
                                backgroundColor: possibleOptionsColorMap[nodeData[resultField]] || '#ccc',
                                color: nodeData[resultField] === "not_applicable" ? "white" : "",
                                lineHeight: 1,
                                paddingTop: '0.15em',
                                paddingBottom: '0.15em',
                            }}
                        >
                            {getResultLabel(nodeData[resultField])}
                        </span>
                    )}
                    {renderExtra && renderExtra(nodeData)}
                </div>
            </div>
        );
    }

    return (
        <Accordion alwaysOpen className={`custom-accordionInAudits ${level > 0 ? 'nested-level' : ''}`}>
            <Accordion.Item eventKey="0">
                <Accordion.Header>
                    <div className="d-flex justify-content-between w-100 align-items-center" style={{ gap: '1rem' }}>
                        <div
                            className="accordion-content-with-icon fw-semibold"
                            style={{
                                textAlign: 'left',
                                maxWidth: '60%',
                                flexShrink: 1,
                                minWidth: 0,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                cursor: onNodeClick ? 'pointer' : 'default'
                            }}
                            title={nodeData[labelField]}
                            onClick={handleClick}
                        >
                            {nodeData[labelField]}
                        </div>
                        <div style={{ flex: '0 0 auto', minWidth: '350px' }}>
                            {nodeData[resultCountsField] && totalCount > 0 && (
                                <ProgressBar
                                    className="rounded"
                                    style={{ marginTop: '5px', height: '20px', overflow: 'hidden', borderRadius: '10px' }}
                                >
                                    {Object.entries(nodeData[resultCountsField]).map(([key, count]) => {
                                        const color = possibleOptionsColorMap[key] || '#6c757d';
                                        const percent = (count * 100) / totalCount;
                                        const labelColor = key === 'not_applicable' ? '#fff' : '#000';
                                        return (
                                            <ProgressBar
                                                key={key}
                                                now={percent}
                                                label={
                                                    <span style={{ color: labelColor, fontWeight: 'bold' }}>
                                                        {`${Math.round(percent)}%`}
                                                    </span>
                                                }
                                                style={{ backgroundColor: color }}
                                            />
                                        );
                                    })}
                                </ProgressBar>
                            )}
                        </div>
                        {renderExtra && renderExtra(nodeData)}
                    </div>
                </Accordion.Header>
                <Accordion.Body>
                    <div className='ms-2'>
                        {Object.entries(nodeData[childrenField] || {}).map(([childId, childData]) => (
                            <AccordionNode
                                key={childId}
                                nodeId={childId}
                                nodeData={childData}
                                level={level + 1}
                                labelField={labelField}
                                childrenField={childrenField}
                                resultField={resultField}
                                resultCountsField={resultCountsField}
                                possibleOptions={possibleOptions}
                                possibleOptionsColorMap={possibleOptionsColorMap}
                                renderExtra={renderExtra}
                                onNodeClick={onNodeClick}
                            />
                        ))}
                    </div>
                </Accordion.Body>
            </Accordion.Item>
        </Accordion>
    );
};

const TreeAccordion = ({
    data,
    labelField = 'node_content',
    childrenField = 'children',
    resultField = 'result',
    resultCountsField = 'resultCounts',
    possibleOptions = [],
    possibleOptionsColorMap = {},
    renderExtra = null,
    onNodeClick = null
}) => {
    return (
        <div>
            {Object.entries(data).map(([id, node]) => (
                <div key={id} className="mb-2">
                    <AccordionNode
                        nodeId={id}
                        nodeData={node}
                        labelField={labelField}
                        childrenField={childrenField}
                        resultField={resultField}
                        resultCountsField={resultCountsField}
                        possibleOptions={possibleOptions}
                        possibleOptionsColorMap={possibleOptionsColorMap}
                        renderExtra={renderExtra}
                        onNodeClick={onNodeClick}
                    />
                </div>
            ))}
        </div>
    );
};

export default TreeAccordion;
