import React from 'react';
import { useSelector } from 'react-redux';
import './Loading.scss';
import { selectIsLoading } from '../../redux/slices/loadingSlice';

const Loading = () => {
  const isLoading = useSelector(selectIsLoading);

  if (!isLoading) return null;

  return (
    <div className="global-loader">
    <div className="spinner"></div>
  </div>
  );
};

export default Loading;
