توضیح کامپوننت TreeAccordion (فارسی)
هدف و کاربرد:

کامپوننت TreeAccordion یک نمایش سلسله‌مراتبی (Tree View) با اکاردئون برای داده‌هایی با ساختار درختی ایجاد می‌کند. این کامپوننت مناسب سیستم‌های GRC، مدیریت ریسک، ممیزی، یا هر نوع داده درختی با نتایج و وضعیت‌ها است.

کامپوننت این امکان را می‌دهد که:

نودهای اصلی و زیرنودها (children) را نمایش دهد.

نتیجه هر نود را با رنگ و متن مشخص نشان دهد.

درصد پیشرفت هر نود را با ProgressBar نمایش دهد.

اطلاعات اضافی (Extra info) را برای هر نود به صورت سفارشی نمایش دهد.

روی کلیک نودها واکنش نشان دهد (event handler).

Props اصلی کامپوننت:
Prop	نوع	توضیح
data	Object	داده درختی اصلی که نودها و زیرنودها در آن تعریف شده‌اند.
labelField	string	نام فیلدی که متن نود در آن ذخیره شده (node_content به صورت پیش‌فرض).
childrenField	string	نام فیلدی که زیرنودها در آن ذخیره شده‌اند (children به صورت پیش‌فرض).
resultField	string	فیلدی که نتیجه نود را نگه می‌دارد (result).
resultCountsField	string	فیلدی که تعداد نتایج مختلف هر نود را نگه می‌دارد (resultCounts).
possibleOptions	Array	آرایه‌ای از گزینه‌ها که هر کدام شامل id و label هستند (مثلاً وضعیت‌های ممیزی).
possibleOptionsColorMap	Object	نگاشت وضعیت‌ها به رنگ‌ها برای نمایش در ProgressBar و label ها.
renderExtra	Function	تابع برای رندر اطلاعات اضافی هر نود. دریافت می‌کند nodeData را و JSX برمی‌گرداند.
onNodeClick	Function	تابع callback هنگام کلیک روی هر نود. دریافت می‌کند nodeData را.
ویژگی‌ها و عملکرد:

درخت اکاردئون:

نودها در صورت داشتن زیرنود، به شکل اکاردئون باز و بسته می‌شوند.

هر سطح از درخت، level خاص خودش را دارد و می‌تواند استایل متفاوتی داشته باشد.

نمایش نتایج با رنگ:

نودها می‌توانند نتایج مختلف داشته باشند (compliant, non_compliant, partially_compliant و غیره).

رنگ هر وضعیت بر اساس possibleOptionsColorMap تعیین می‌شود.

نوار پیشرفت (ProgressBar):

درصد هر نتیجه در نودهای دارای چند نتیجه نمایش داده می‌شود.

به کاربر کمک می‌کند وضعیت کلی هر نود را در یک نگاه ببیند.

Extra Info سفارشی:

می‌توانید اطلاعات اضافی برای هر نود نمایش دهید، مثلاً توضیح، تاریخ، یا شاخص دیگر.

واکنش به کلیک:

با onNodeClick می‌توانید روی کلیک نودها، داده‌ها را دریافت یا عملیاتی مانند نمایش جزئیات انجام دهید.

نمونه استفاده:
<TreeAccordion
  data={mockData}
  labelField="node_content"
  childrenField="children"
  resultField="result"
  resultCountsField="resultCounts"
  possibleOptions={possibleOptions}
  possibleOptionsColorMap={possibleOptionsColorMap}
  renderExtra={(nodeData) => <span>{nodeData.extraInfo}</span>}
  onNodeClick={(nodeData) => console.log("Node clicked:", nodeData)}
/>

TreeAccordion Component Documentation (English)
Purpose & Use Case:

The TreeAccordion component provides a hierarchical tree view with accordion UI for tree-structured data. It's particularly useful for GRC systems, risk management, audit dashboards, or any hierarchical dataset with results/statuses.

This component allows you to:

Display parent nodes and their child nodes.

Show the result of each node with colors and labels.

Display a progress bar for result counts.

Render custom extra information for each node.

Handle node clicks with an event handler.

Main Props:
Prop	Type	Description
data	Object	Main hierarchical data containing nodes and children.
labelField	string	Field name for node content (default: node_content).
childrenField	string	Field name for child nodes (default: children).
resultField	string	Field that holds node result (default: result).
resultCountsField	string	Field that holds result counts per node (default: resultCounts).
possibleOptions	Array	Array of possible result options with id and label.
possibleOptionsColorMap	Object	Mapping of result IDs to colors for labels and progress bars.
renderExtra	Function	Function to render extra info per node. Receives nodeData and returns JSX.
onNodeClick	Function	Callback triggered when a node is clicked. Receives nodeData.
Features:

Accordion Tree:

Nodes with children expand/collapse like an accordion.

Each level has its own styling (level prop).

Result Display with Color:

Nodes can have different results (compliant, non_compliant, etc.).

Colors are defined via possibleOptionsColorMap.

Progress Bar:

Displays percentage of each result for nodes with multiple results.

Provides a quick visual summary of the node’s overall status.

Custom Extra Info:

Render extra information such as description, date, or other metrics per node.

Node Click Handling:

Using onNodeClick, you can perform actions or show details when a node is clicked.

Example Usage:
<TreeAccordion
  data={mockData}
  labelField="node_content"
  childrenField="children"
  resultField="result"
  resultCountsField="resultCounts"
  possibleOptions={possibleOptions}
  possibleOptionsColorMap={possibleOptionsColorMap}
  renderExtra={(nodeData) => <span>{nodeData.extraInfo}</span>}
  onNodeClick={(nodeData) => console.log("Node clicked:", nodeData)}
/>
