export const catchAsyncError = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
    console.log("catchAsyncError middleware executed");
  };
};


