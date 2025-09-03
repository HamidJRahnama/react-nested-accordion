
import { Container, Row, Col, Table } from 'react-bootstrap';
import TreeAccordion from './TreeAccordions';
import { mockData, possibleOptions, possibleOptionsColorMap } from '../../data/mockNestedData';

export default function TreeAccordionDocs() {
  return (
    <Container style={{ padding: '20px' }}>
      <h1>TreeAccordion Documentation</h1>

      {/* Overview */}
      <section style={{ marginTop: '20px' }}>
        <h2>Overview</h2>
        <p>
          <strong>TreeAccordion</strong> is a React component for displaying hierarchical data
          in an accordion format. It is useful for showing risk statuses, policy compliance,
          or any tree-structured data where nodes can have a status represented by colors.
        </p>
        <p>Main features:</p>
        <ul>
          <li>Display hierarchical data with expandable/collapsible accordions</li>
          <li>Show status distribution with a <code>ProgressBar</code></li>
          <li>Support for multiple nested levels</li>
          <li>Customizable color mapping for results</li>
          <li>Ability to render extra information for each node using <code>renderExtra</code></li>
          <li>Clickable nodes with <code>onNodeClick</code> callback</li>
        </ul>
      </section>

      {/* Live Example */}
      <section style={{ marginTop: '40px' }}>
        <h2>Usage Example</h2>
        <TreeAccordion
          data={mockData}
          labelField="node_content"
          childrenField="children"
          resultField="result"
          resultCountsField="resultCounts"
          possibleOptions={possibleOptions}
          possibleOptionsColorMap={possibleOptionsColorMap}
          renderExtra={(nodeData) => (
            <span style={{ fontStyle: 'italic', fontSize: '0.8rem' }}>
              Extra info: {nodeData.extraInfo || "N/A"}
            </span>
          )}
          onNodeClick={(nodeData) => console.log("Node clicked:", nodeData)}
        />
      </section>

      {/* Props */}
      <section style={{ marginTop: '40px' }}>
        <h2>Props</h2>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Description</th>
              <th>Default</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>data</td>
              <td>Object</td>
              <td>Tree data structure to render</td>
              <td>-</td>
            </tr>
            <tr>
              <td>labelField</td>
              <td>string</td>
              <td>Field name containing the node label</td>
              <td>'node_content'</td>
            </tr>
            <tr>
              <td>childrenField</td>
              <td>string</td>
              <td>Field name containing child nodes</td>
              <td>'children'</td>
            </tr>
            <tr>
              <td>resultField</td>
              <td>string</td>
              <td>Field name containing node status</td>
              <td>'result'</td>
            </tr>
            <tr>
              <td>resultCountsField</td>
              <td>string</td>
              <td>Field name containing result counts</td>
              <td>'resultCounts'</td>
            </tr>
            <tr>
              <td>possibleOptions</td>
              <td>Array</td>
              <td>Array of possible status options with <code>id</code> and <code>label</code></td>
              <td>[]</td>
            </tr>
            <tr>
              <td>possibleOptionsColorMap</td>
              <td>Object</td>
              <td>Color mapping object for each result</td>
              <td>{}</td>
            </tr>
            <tr>
              <td>renderExtra</td>
              <td>function</td>
              <td>Function to render extra info for each node</td>
              <td>null</td>
            </tr>
            <tr>
              <td>onNodeClick</td>
              <td>function</td>
              <td>Callback fired when a node is clicked</td>
              <td>null</td>
            </tr>
          </tbody>
        </Table>
      </section>

      {/* Example Colors */}
      <section style={{ marginTop: '40px' }}>
        <h2>Example Options and Colors</h2>
        <Row>
          {possibleOptions.map((opt) => (
            <Col key={opt.id} xs={6} md={4} lg={3} style={{ marginBottom: '10px' }}>
              <div
                style={{
                  backgroundColor: possibleOptionsColorMap[opt.id],
                  color: '#000',
                  padding: '8px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  textAlign: 'center'
                }}
              >
                {opt.label}
              </div>
            </Col>
          ))}
        </Row>
      </section>
    </Container>
  );
}
