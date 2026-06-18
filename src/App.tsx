import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Chat from "./pages/StartChat.tsx";
import Signup from "./pages/Signup.tsx";
import Astrologers from "./pages/Astrologers.tsx";
import AstrologerChat from "./pages/AstrologerChat.tsx";
import NotFound from "./pages/NotFound.tsx";
import Login from "./pages/Login.tsx";
import Profile from "./pages/ProfilePage.tsx";
import AstrologerDashboard from "./pages/AstrologerDashboard.tsx";
import OtpVerification from "./pages/OtpVerification.tsx";
import BasicInfo from "./pages/BasicInfo.tsx";
import BirthDetails from "./pages/BirthDetails.tsx";
import Bio from "./pages/Bio.tsx";
import ProfilePhoto from "./pages/ProfilePhoto.tsx";
import ProfilePreview from "./pages/ProfilePreview.tsx";
import PsychicDetails from "./pages/PsychicDetails.tsx";
import BecomePsychic from "./pages/BecomePsychic.tsx";
import ProfessionalInfo from "./pages/ProfessionalInfo.tsx";
import SkillsSelection from "./pages/SkillsSelection.tsx";
import PricingSetup from "./pages/PricingSetup.tsx";
import ProfilePhotoUpload from "./pages/ProfilePhotoUpload.tsx";
import ReviewSubmit from "./pages/ReviewSubmit.tsx";
import PsychicConfirmation from "./pages/PsychicConfirmation.tsx";
import WalletPage from "./pages/WalletPage.tsx";
import PsychicDashboard from "./pages/PsychicDashboard.tsx";
import BirthChart from "./pages/BirthChart.tsx";
import Horoscope from "./pages/Horoscope.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<OtpVerification />} />
          <Route path="/astrologer" element={<Astrologers />} />
          <Route path="/chat/:id" element={<AstrologerChat />} />
          <Route
            path="/astrologer-dashboard"
            element={<AstrologerDashboard />}
          />
          <Route path="/basic-info" element={<BasicInfo />} />
          <Route path="/birth-details" element={<BirthDetails />} />
          <Route path="/profile-photo" element={<ProfilePhoto />} />
          <Route path="/profile-preview" element={<ProfilePreview />} />
          <Route path="/psychic-details/:id" element={<PsychicDetails />} />
          <Route path="/horoscope" element={<Horoscope/>}/>
          <Route path="/birthChart" element={<BirthChart />} />
          <Route path="/bio" element={<Bio />} />
          <Route path="/complete-profile" element={<Profile />} />
          <Route path="/chat/:id" element={<AstrologerChat />} />
          <Route path="/psychic-onboarding" element={<BecomePsychic />} />
          <Route path="/professional-info" element={<ProfessionalInfo />} />
          <Route path="/skills-selection" element={<SkillsSelection />} />

          <Route path="/pricing-setup" element={<PricingSetup />} />
          <Route
path="/review-submit"
element={<ReviewSubmit/>}
/>
<Route
path="/psychic-confirmation"
element={<PsychicConfirmation/>}
/>
<Route
path="/psychic-dashboard"
element={<PsychicDashboard/>}
/>
          <Route
            path="/profile-photo-upload"
            element={<ProfilePhotoUpload />}
          />
          <Route
path="/wallet"
element={<WalletPage/>}
/>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
