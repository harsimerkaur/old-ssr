import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

export default function useFormThanks() {
  const [showFullForm, setShowFullForm] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const { actionType } = useSelector(store => store.extrasReducer);

  useEffect(() => {
    if (actionType === 'FEEDBACK/RECEIVED') {
      setShowFullForm(false);
      setShowThanks(true);
    }
  }, []);

  function openFormHandler() {
    setShowFullForm(!showFullForm);
    setShowThanks(false);
  }

  return [showFullForm, showThanks, openFormHandler];
}
