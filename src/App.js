import { BrowserRouter, Routes, Route } from "react-router-dom";
import { mockData, possibleOptions, possibleOptionsColorMap } from "./data/mockNestedData";
import TreeAccordion from "./Components/treeAccordions/TreeAccordions";
import NotFound from "./Components/NotFound";
import TreeAccordionDocs from "./Components/treeAccordions/TreeAccordionDocs";
import Header from "./Components/Header";

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
      <Routes>
        
        <Route
          path="/"
          element={
            <TreeAccordion
            data={mockData}
            labelField="node_content"
            childrenField="children"
            resultField="result"
            resultCountsField="resultCounts"
            possibleOptions={possibleOptions}
            possibleOptionsColorMap={possibleOptionsColorMap}
            renderExtra={(nodeData) => (
              <span style={{ fontStyle: "italic", fontSize: "0.8rem" }}>
                  Extra info: {nodeData.extraInfo || "N/A"}
                </span>
              )}
              onNodeClick={(nodeData) => console.log("Node clicked:", nodeData)}
              />
          }
          />

        
        <Route
          path="tree-accordion"
          element={
            <TreeAccordion
            data={mockData}
              labelField="node_content"
              childrenField="children"
              resultField="result"
              resultCountsField="resultCounts"
              possibleOptions={possibleOptions}
              possibleOptionsColorMap={possibleOptionsColorMap}
              renderExtra={(nodeData) => (
                <span style={{ fontStyle: "italic", fontSize: "0.8rem" }}>
                  Extra info: {nodeData.extraInfo || "N/A"}
                </span>
              )}
              onNodeClick={(nodeData) => console.log("Node clicked:", nodeData)}
              />
            }
        />

        
        <Route path="/docs" element={<TreeAccordionDocs />} />


        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
            </>
  );
}

export default App;
