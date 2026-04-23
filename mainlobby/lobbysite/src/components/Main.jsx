import '../css/main.css';
import Slider from './Slider';
import FirstPage from './FirstPage';
import AboutUs from './AboutUs';
import WhoWeAre from './WhoWeAre';
import EthicPolice from './EthicPolice';
import Membership from './Membership';
import Calendar from './Calendar';
import { Routes, Route } from 'react-router-dom';
import OrganisationMembers from './OrganisationMembers';
import MembershipTicket from './MembershipTicket';
import Actual from './Actual';
import News from './News';
import NewsDetail from './NewsDetail';
import EventDetail from './EventDetail';

const Main = () => {
  return (
    <main className="main">
      <div className="main__container">
        <div className="main__block">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <FirstPage />
                  <Slider />
                </>
              }
            />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/ethic-police" element={<EthicPolice />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/membership-ticket" element={<MembershipTicket />} />
            <Route path="/organisation-members" element={<OrganisationMembers />} />
            <Route path="/actual" element={<Actual />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/calendar/:id" element={<EventDetail />} />
          </Routes>
        </div>
      </div>
    </main>
  );
};

export default Main;
