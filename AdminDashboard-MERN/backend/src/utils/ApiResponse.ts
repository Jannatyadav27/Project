export default class ApiResponse {
  
  statusCode: number;
  data: any;
  message: string;
  success: boolean;

  constructor(
     statusCode=200,
     data= {},
     message='Success'
  ){
     this.statusCode = statusCode;
     this.data = data;
     this.message = message;
     this.success = true;
  }
}