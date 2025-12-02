const logger = () => next => action => {
  // console.info(action.type);
  const result = next(action);
  return result;
};

export default logger;
