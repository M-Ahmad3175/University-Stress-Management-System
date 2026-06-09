import React from 'react';
import SurveyForm from '../components/SurveyForm';
import Navbar from '../components/Layout/Navbar';
import { Toaster } from 'react-hot-toast';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Toaster position="top-right" />
      <SurveyForm />
    </>
  );
};

export default HomePage;