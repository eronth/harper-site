import { useState } from 'react'
import { Routes, Route, Navigate, useParams } from 'react-router-dom'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { KitchenTimersProvider } from './components/KitchenTimers'
import ScrollToHash from './components/ScrollToHash/ScrollToHash'
import Home from './pages/Home/HomePage'
import VacaStayca from './pages/VacaStayca/VacaStaycaPage'
import FoodRecipes from './pages/Recipes/FoodRecipes/FoodRecipesPage'
import IndividualFoodRecipePage from './pages/Recipes/FoodRecipes/IndividualFoodRecipePage'
import DrinkRecipes from './pages/Recipes/DrinkRecipes/DrinkRecipesPage'
import IndividualDrinkRecipePage from './pages/Recipes/DrinkRecipes/IndividualDrinkRecipePage'

import SeasonalCheer from       './pages/SeasonalCheer/SeasonalCheerPage'
import SpringCheer from         './pages/SeasonalCheer/SpringCheer/SpringCheerPage'
import SummerCheer from         './pages/SeasonalCheer/SummerCheer/SummerCheerPage'
import AutumnCheer from         './pages/SeasonalCheer/AutumnCheer/AutumnCheerPage'
import WinterCheer from         './pages/SeasonalCheer/WinterCheer/WinterCheerPage'
import HolidayVillagePage from  './pages/SeasonalCheer/WinterCheer/HolidayVillage/HolidayVillagePage'
import BuildingAlbumPage from   './pages/SeasonalCheer/WinterCheer/HolidayVillage/BuildingAlbumPage/BuildingAlbumPage'
import OrnamentsPage from       './pages/SeasonalCheer/WinterCheer/Ornaments/OrnamentsPage'
import PipeTreeForestPage from  './pages/SeasonalCheer/WinterCheer/PipeTreeForest/PipeTreeForestPage'

import WeddingRegistry from './pages/WeddingRegistry/WeddingRegistryPage'
import HobbyBench from './pages/HobbyBench/HobbyBench'
import PaintCollection from './pages/HobbyBench/PaintCollection/PaintCollection'
import ProjectsAndCrafts from './pages/ProjectsAndCrafts/ProjectsAndCrafts'
import IndividualProjectPage from './pages/ProjectsAndCrafts/IndividualProjectPage/IndividualProjectPage'
import MagicTheGathering from './pages/MagicTheGathering/MagicTheGatheringPage'
import LittleWebTools from './pages/LittleWebTools/LittleWebTools'
import BookCorner from './pages/BookCorner/BookCorner'
import GameCove from './pages/GameCove/GameCove'
import GaslandsPage from './pages/GameCove/Gaslands/GaslandsPage'
import './App.css'

function LegacyProjectRedirect() {
  const { projectId } = useParams()
  return <Navigate to={`/hobby-bench/projects/project/${projectId}`} replace />
}

function LegacyWebToolsRedirect() {
  const { toolId } = useParams()
  return <Navigate to={`/hobby-bench/web-tools${toolId ? `/${toolId}` : ''}`} replace />
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <KitchenTimersProvider>
      <ScrollToHash />
      <div className="app">
        <Header onMenuToggle={toggleSidebar} />
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar}
        />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vacations" element={<VacaStayca />} />
            <Route path="/food-recipes" element={<FoodRecipes />} />
            <Route path="/food-recipes/recipe/:recipeId" element={<IndividualFoodRecipePage />} />
            <Route path="/drink-recipes" element={<DrinkRecipes />} />
            <Route path="/drink-recipes/recipe/:recipeId" element={<IndividualDrinkRecipePage />} />
            <Route path="/hobby-bench">
              <Route index element={<HobbyBench />} />
              <Route path="projects" element={<ProjectsAndCrafts />} />
              <Route path="projects/project/:projectId" element={<IndividualProjectPage />} />
              <Route path="paints" element={<PaintCollection />} />
              <Route path="web-tools/:toolId?" element={<LittleWebTools />} />
            </Route>
            <Route path="/projects" element={<Navigate to="/hobby-bench/projects" replace />} />
            <Route path="/projects/project/:projectId" element={<LegacyProjectRedirect />} />

            <Route path="/seasonal-cheering">
              <Route index element={<SeasonalCheer />} />
              <Route path="spring" element={<SpringCheer />} />
              <Route path="summer" element={<SummerCheer />} />
              <Route path="autumn" element={<AutumnCheer />} />
              <Route path="winter">
                <Route index element={<WinterCheer />} />
                <Route path="holiday-village" element={<HolidayVillagePage />} />
                <Route path="holiday-village/:buildingId" element={<BuildingAlbumPage />} />
                <Route path="ornaments" element={<OrnamentsPage />} />
                <Route path="pipe-tree-forest" element={<PipeTreeForestPage />} />
              </Route>
            </Route>

            <Route path="/wedding" element={<Navigate to="/wedding-registry" replace />} />
            <Route path="/wedding-registry" element={<WeddingRegistry />} />
            <Route path="/magic-the-gathering" element={<Navigate to="/game-cove/magic-the-gathering" replace />} />
            <Route path="/book-corner" element={<BookCorner />} />
            <Route path="/game-cove">
              <Route index element={<GameCove />} />
              <Route path="magic-the-gathering" element={<MagicTheGathering />} />
              <Route path="gaslands/*" element={<GaslandsPage />} />
            </Route>
            <Route path="/little-web-tools/:toolId?" element={<LegacyWebToolsRedirect />} />
          </Routes>
        </main>
      </div>
    </KitchenTimersProvider>
  )
}

export default App
