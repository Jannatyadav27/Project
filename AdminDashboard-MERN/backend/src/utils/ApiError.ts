class ApiError extends Error {
  
  statusCode: number;
  message: string;
  data: null;
  success: boolean;
  errors: any;

  constructor(
    statusCode = 500,
    message="Somehing went wrong!!",
    errors = [],
    stack = ""
  ) { 
    super();
    this.statusCode = statusCode;
    this.message = message;
    this.data = null;
    this.errors = errors;
    this.success = false;

    if(stack){
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;