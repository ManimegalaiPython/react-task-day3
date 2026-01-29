// import { useState } from "react";

// /* -------- Day2: Tasks 1–50 -------- */
// import Welcome from "./components/day2/Welcome";
// import ProfileCard from "./components/day2/ProfileCard";
// import Counter from "./components/day2/Counter";
// import TodayDate from "./components/day2/TodayDate";
// import ToggleButton from "./components/day2/ToggleButton";

// import InputDisplay from "./components/day2/InputDisplay";
// import ColorSwitcher from "./components/day2/ColorSwitch";
// import FruitList from "./components/day2/FruitList";
// import BooleanText from "./components/day2/BooleanText";
// import ClickCounter from "./components/day2/ClickCounter";

// import ReusableButton from "./components/day2/ReusableButton";
// import CheckboxWarning from "./components/day2/CheckboxWarning";
// import AgeUpdater from "./components/day2/AgeUpdater";
// import LikeButton from "./components/day2/LikeButton";
// import Header from "./components/day2/Header";
// import Footer from "./components/day2/Footer";

// import ImageToggle from "./components/day2/ImageToggle";
// import Greeting from "./components/day2/Greeting";
// import StudentList from "./components/day2/StudentList";
// import Loader from "./components/day2/Loader";
// import Calculator from "./components/day2/Calculator";

// import TodoList from "./components/day2/TodoList";
// import FormDisplay from "./components/day2/FormDisplay";
// import PasswordToggle from "./components/day2/PasswordToggle";
// import ProductSearch from "./components/day2/ProductSearch";
// import CharCounter from "./components/day2/CharCounter";
// import LoginForm from "./components/day2/LoginForm";
// import ThemeToggle from "./components/day2/ThemeToggle";
// import DynamicDropdown from "./components/day2/DynamicDropdown";
// import CompletedList from "./components/day2/CompletedList";
// import TabSwitch from "./components/day2/TabSwitch";

// import ModalPopup from "./components/day2/ModalPopup";
// import StarRating from "./components/day2/StarRating";
// import ResetForm from "./components/day2/ResetForm";
// import Card from "./components/day2/Card";
// import ImageGallery from "./components/day2/ImageGallery";
// import RenderCounter from "./components/day2/RenderCounter";
// import Notification from "./components/day2/Notification";
// import DisabledForm from "./components/day2/DisabledForm";
// import FAQAccordion from "./components/day2/FAQAAccordion";
// import DropdownMenu from "./components/day2/DropdownMenu";

// import NotesApp from "./components/day2/NotesApp";
// import ShoppingCart from "./components/day2/ShoppingCart";
// import BMICalculator from "./components/day2/BMICalculator";
// import WeatherUI from "./components/day2/WeatherUI";
// import TimerApp from "./components/day2/TimerApp";
// import FormWizard from "./components/day2/FormWizard";
// import FeedbackForm from "./components/day2/FeedbackForm";
// import Dashboard from "./components/day2/Dashboard";
// import QuizApp from "./components/day2/QuizApp";
// import ReusableLayout from "./components/day2/ReusableLayout";

// function App() {
//   const [view, setView] = useState("task1");

//   // Full task list 1–50
//   const tasks = [
//     { id: "task1", name: "Welcome" },
//     { id: "task2", name: "Profile Card" },
//     { id: "task3", name: "Counter" },
//     { id: "task4", name: "Today's Date" },
//     { id: "task5", name: "Toggle Button" },
//     { id: "task6", name: "Input Display" },
//     { id: "task7", name: "Color Switcher" },
//     { id: "task8", name: "Fruit List" },
//     { id: "task9", name: "Boolean Text" },
//     { id: "task10", name: "Click Counter" },
//     { id: "task11", name: "Reusable Button" },
//     { id: "task12", name: "Checkbox Warning" },
//     { id: "task13", name: "Age Updater" },
//     { id: "task14", name: "Like Button" },
//     { id: "task15", name: "Header/Footer" },
//     { id: "task16", name: "Image Toggle" },
//     { id: "task17", name: "Greeting" },
//     { id: "task18", name: "Student List" },
//     { id: "task19", name: "Loader" },
//     { id: "task20", name: "Calculator" },
//     { id: "task21", name: "Todo List" },
//     { id: "task22", name: "Form Display" },
//     { id: "task23", name: "Password Toggle" },
//     { id: "task24", name: "Product Search" },
//     { id: "task25", name: "Char Counter" },
//     { id: "task26", name: "Login Form" },
//     { id: "task27", name: "Theme Toggle" },
//     { id: "task28", name: "Dynamic Dropdown" },
//     { id: "task29", name: "Completed List" },
//     { id: "task30", name: "Tab Switch" },
//     { id: "task31", name: "Modal Popup" },
//     { id: "task32", name: "Star Rating" },
//     { id: "task33", name: "Reset Form" },
//     { id: "task34", name: "Card Component" },
//     { id: "task35", name: "Image Gallery" },
//     { id: "task36", name: "Render Counter" },
//     { id: "task37", name: "Notification Alert" },
//     { id: "task38", name: "Disabled Form" },
//     { id: "task39", name: "FAQ Accordion" },
//     { id: "task40", name: "Dropdown Menu" },
//     { id: "task41", name: "Notes App" },
//     { id: "task42", name: "Shopping Cart" },
//     { id: "task43", name: "BMI Calculator" },
//     { id: "task44", name: "Weather UI" },
//     { id: "task45", name: "Timer App" },
//     { id: "task46", name: "Form Wizard" },
//     { id: "task47", name: "Feedback Form" },
//     { id: "task48", name: "Dashboard" },
//     { id: "task49", name: "Quiz App" },
//     { id: "task50", name: "Reusable Layout" },
//   ];

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <Header />
//       <h1>React Tasks (1–50)</h1>

//       <div style={{ display: "flex", gap: "30px" }}>
//         {/* Vertical buttons */}
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: "5px",
//             width: "220px",
//             maxHeight: "80vh",
//             overflowY: "auto",
//           }}
//         >
//           {tasks.map((task) => (
//             <button
//               key={task.id}
//               onClick={() => setView(task.id)}
//               style={{
//                 padding: "5px",
//                 textAlign: "left",
//                 cursor: "pointer",
//                 background: view === task.id ? "#333" : "#f0f0f0",
//                 color: view === task.id ? "#fff" : "#333",
//                 border: "none",
//                 borderRadius: "3px",
//               }}
//             >
//               {task.id.replace("task", "")}. {task.name}
//             </button>
//           ))}
//         </div>

//         {/* Task display */}
//         <div style={{ flex: 1 }}>
//           {view === "task1" && <Welcome />}
//           {view === "task2" && <ProfileCard />}
//           {view === "task3" && <Counter />}
//           {view === "task4" && <TodayDate />}
//           {view === "task5" && <ToggleButton />}
//           {view === "task6" && <InputDisplay />}
//           {view === "task7" && <ColorSwitcher />}
//           {view === "task8" && <FruitList />}
//           {view === "task9" && <BooleanText />}
//           {view === "task10" && <ClickCounter />}
//           {view === "task11" && (
//             <>
//               <h2>Task 11: Reusable Button</h2>
//               <ReusableButton text="Button 1" onClick={() => alert("Button 1")} />
//               <ReusableButton text="Button 2" onClick={() => alert("Button 2")} />
//               <ReusableButton text="Button 3" onClick={() => alert("Button 3")} />
//             </>
//           )}
//           {view === "task12" && <CheckboxWarning />}
//           {view === "task13" && <AgeUpdater />}
//           {view === "task14" && <LikeButton />}
//           {view === "task15" && <p>Header & Footer are reused in App.jsx</p>}
//           {view === "task16" && <ImageToggle />}
//           {view === "task17" && <Greeting />}
//           {view === "task18" && <StudentList />}
//           {view === "task19" && <Loader />}
//           {view === "task20" && <Calculator />}
//           {view === "task21" && <TodoList />}
//           {view === "task22" && <FormDisplay />}
//           {view === "task23" && <PasswordToggle />}
//           {view === "task24" && <ProductSearch />}
//           {view === "task25" && <CharCounter />}
//           {view === "task26" && <LoginForm />}
//           {view === "task27" && <ThemeToggle />}
//           {view === "task28" && <DynamicDropdown />}
//           {view === "task29" && <CompletedList />}
//           {view === "task30" && <TabSwitch />}
//           {view === "task31" && <ModalPopup />}
//           {view === "task32" && <StarRating />}
//           {view === "task33" && <ResetForm />}
//           {view === "task34" && <Card title="Card Title" description="This is a reusable card component." />}
//           {view === "task35" && <ImageGallery />}
//           {view === "task36" && <RenderCounter />}
//           {view === "task37" && <Notification />}
//           {view === "task38" && <DisabledForm />}
//           {view === "task39" && <FAQAccordion />}
//           {view === "task40" && <DropdownMenu />}
//           {view === "task41" && <NotesApp />}
//           {view === "task42" && <ShoppingCart />}
//           {view === "task43" && <BMICalculator />}
//           {view === "task44" && <WeatherUI />}
//           {view === "task45" && <TimerApp />}
//           {view === "task46" && <FormWizard />}
//           {view === "task47" && <FeedbackForm />}
//           {view === "task48" && <Dashboard />}
//           {view === "task49" && <QuizApp />}
//           {view === "task50" && (
//             <ReusableLayout sidebarItems={["Home", "Profile", "Settings"]}>
//               <p>This is the main content inside Reusable Layout.</p>
//             </ReusableLayout>



//           )}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default App;



import { useState } from "react";
/* -------- Day3 Tasks 1–10 -------- */
import Task1_TodoApp from "./components/day3/Task1_TodoApp";
import Task2_Login from "./components/day3/Task2_Login";
import Task3_ProductList from "./components/day3/Task3_ProductList";
import Task4_Counter from "./components/day3/Task4_Counter";
import Task5_ThemeSwitcher from "./components/day3/Task5_ThemeSwitcher";
import Task6_Modal from "./components/day3/Task6_Modal";
import Task7_Pagination from "./components/day3/Task7_Pagination";
import Task8_FormValidation from "./components/day3/Task8_FormValidation";
import Task9_Tabs from "./components/day3/Task9_Tabs";
import Task10_StarRating from "./components/day3/Task10_StarRating";
/* -------- Day3 Tasks 11–50 -------- */
import Task11_ShoppingCart from "./components/day3/Task11_ShoppingCart";
import Task12_PasswordStrength from "./components/day3/Task12_PasswordStrength";
import Task13_Timer from "./components/day3/Task13_Timer";
import Task14_AccordionFAQ from "./components/day3/Task14_AccordionFAQ";
import Task15_DynamicDropdown from "./components/day3/Task15_DynamicDropdown";
import Task16_ReusableInput from "./components/day3/Task16_ReusableInput";
import Task17_Notification from "./components/day3/Task17_AlertSystem";
import Task18_ControlledForm from "./components/day3/Task18_ControlledForm";
import Task19_SearchBar from "./components/day3/Task19_SearchBar";
import Task20_SidebarLayout from "./components/day3/Task20_SidebarLayout";
import Task21_DashboardCards from "./components/day3/Task21_DashboardCards";
import Task22_CharCounter from "./components/day3/Task22_CharCounter";
import Task23_FileUpload from "./components/day3/Task23_FileUpload";
import Task24_CheckboxList from "./components/day3/Task24_CheckboxList";
import Task25_Stepper from "./components/day3/Task25_Stepper";
import Task26_CurrencyConverter from "./components/day3/Task26_CurrencyConverter";
import Task27_ToggleSwitch from "./components/day3/Task27_ToggleSwitch";
import Task28_ListSorting from "./components/day3/Task28_ListSorting";
import Task29_QuizApp from "./components/day3/Task29_QuizApp";
import Task30_ReusableButton from "./components/day3/Task30_ReusableButton";
import Task31_SearchFilter from "./components/day3/Task31_SearchFilter";
import Task32_DataTable from "./components/day3/Task32_DataTable";
import Task33_CountdownTimer from "./components/day3/Task33_CountdownTimer";
import Task34_FormReset from "./components/day3/Task34_FormReset";
import Task35_LikeDislike from "./components/day3/Task35_LikeDislike";
import Task36_LoadingSpinner from "./components/day3/Task36_LoadingSpinner";
import Task37_Tooltip from "./components/day3/Task37_Tooltip";
import Task38_Breadcrumb from "./components/day3/Task38_Breadcrumb";
import Task39_ImageSlider from "./components/day3/Task39_ImageSlider";
import Task40_ResponsiveNavbar from "./components/day3/Task40_ResponsiveNavbar";
import Task41_NotesApp from "./components/day3/Task41_NotesApp";
import Task42_AuthUI from "./components/day3/Task42_AuthUI";
import Task43_TogglePassword from "./components/day3/Task43_TogglePassword";
import Task44_ProductCard from "./components/day3/Task44_ProductCard";
import Task45_SearchHistory from "./components/day3/Task45_SearchHistory";
import Task46_ConfirmModal from "./components/day3/Task46_ConfirmModal";
import Task47_TextFormatter from "./components/day3/Task47_TextFormatter";
import Task48_ColorPicker from "./components/day3/Task48_ColorPicker";
import Task49_ExpenseTracker from "./components/day3/Task49_ExpenseTracker";
import Task50_FormListFilter from "./components/day3/Task50_FormListFilter";
import Task17_AlertSystem from "./components/day3/Task17_AlertSystem";
function App() {
  const [view, setView] = useState("task1");
  const tasks = Array.from({ length: 50 }, (_, i) => ({
    id: `task${i + 1}`,
    name: `Task ${i + 1}`
  }));
  const getComponent = (id) => {
    switch(id) {
      case "task1": return <Task1_TodoApp />;
      case "task2": return <Task2_Login />;
      case "task3": return <Task3_ProductList />;
      case "task4": return <Task4_Counter />;
      case "task5": return <Task5_ThemeSwitcher />;
      case "task6": return <Task6_Modal />;
      case "task7": return <Task7_Pagination />;
      case "task8": return <Task8_FormValidation />;
      case "task9": return <Task9_Tabs />;
      case "task10": return <Task10_StarRating />;
      case "task11": return <Task11_ShoppingCart />;
      case "task12": return <Task12_PasswordStrength />;
      case "task13": return <Task13_Timer />;
      case "task14": return <Task14_AccordionFAQ />;
      case "task15": return <Task15_DynamicDropdown />;
      case "task16": return <Task16_ReusableInput />;
      case "task17": return <Task17_AlertSystem/>;
      case "task18": return <Task18_ControlledForm />;
      case "task19": return <Task19_SearchBar />;
      case "task20": return <Task20_SidebarLayout />;
      case "task21": return <Task21_DashboardCards />;
      case "task22": return <Task22_CharCounter />;
      case "task23": return <Task23_FileUpload />;
      case "task24": return <Task24_CheckboxList />;
      case "task25": return <Task25_Stepper />;
      case "task26": return <Task26_CurrencyConverter />;
      case "task27": return <Task27_ToggleSwitch />;
      case "task28": return <Task28_ListSorting />;
      case "task29": return <Task29_QuizApp />;
      case "task30": return <Task30_ReusableButton />;
      case "task31": return <Task31_SearchFilter />;
      case "task32": return <Task32_DataTable />;
      case "task33": return <Task33_CountdownTimer />;
      case "task34": return <Task34_FormReset />;
      case "task35": return <Task35_LikeDislike />;
      case "task36": return <Task36_LoadingSpinner />;
      case "task37": return <Task37_Tooltip />;
      case "task38": return <Task38_Breadcrumb />;
      case "task39": return <Task39_ImageSlider />;
      case "task40": return <Task40_ResponsiveNavbar />;
      case "task41": return <Task41_NotesApp />;
      case "task42": return <Task42_AuthUI />;
      case "task43": return <Task43_TogglePassword />;
      case "task44": return <Task44_ProductCard />;
      case "task45": return <Task45_SearchHistory />;
      case "task46": return <Task46_ConfirmModal />;
      case "task47": return <Task47_TextFormatter />;
      case "task48": return <Task48_ColorPicker />;
      case "task49": return <Task49_ExpenseTracker />;
      case "task50": return <Task50_FormListFilter />;
      default: return <p>Select a task</p>;
    }
  }
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Sidebar Buttons */}
      <div style={{
        width: "220px", 
        overflowY: "auto", 
        background: "#f4f4f4", 
        padding: "10px", 
        borderRight: "1px solid #ddd"
      }}>
        <h3 style={{ marginTop: 0, textAlign: "center" }}>Day3 Tasks</h3>
        {tasks.map(task => (
          <button 
            key={task.id} 
            onClick={() => setView(task.id)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "8px 10px",
              marginBottom: "4px",
              background: view === task.id ? "#007bff" : "#fff",
              color: view === task.id ? "#fff" : "#000",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            {task.id.replace("task","")}. {task.name}
          </button>
        ))}
      </div>
      {/* Task Display */}
      <div style={{ flex: 1, padding: "20px", overflowY: "auto", background: "#fafafa" }}>
        {getComponent(view)}
      </div>
    </div>
  );
}
export default App;

