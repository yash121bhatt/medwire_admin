// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// export const environment = {
//   production: false,
//   apiUrl: "http://52.72.244.43:3000/api/",
//  // apiUrl: "http://192.168.1.6:3000/api/",
//   documentUrl: "http://52.72.244.43:3000/member/",
//   prescriptionpdfUrl : "http://52.72.244.43:3000/prescription_pdfs/"
// };

export const environment = {
  production: false,
  // apiUrl: "https://api.medwire.in/api/",
  // documentUrl: "https://api.medwire.in/member/",
  // prescriptionpdfUrl: "https://api.medwire.in/prescription_pdfs/"
  // apiUrl: "https://api-medwire.onrender.com/api/",
  // documentUrl: "https://api-medwire.onrender.com/member/",
  // prescriptionpdfUrl: "https://api-medwire.onrender.com/prescription_pdfs/"

  // apiUrl: "http://localhost:3000/api/",
  // documentUrl: "http://localhost:3000/member/",
  // prescriptionpdfUrl: "http://localhost:3000/prescription_pdfs/"

  // apiUrl: "https://api-dev-medwire.onrender.com/api/",
  apiUrl: "https://medwire-api.onrender.com/api/",
  documentUrl: "https://res.cloudinary.com/dqpruenbu/image/upload/yash_medwire_dev/member/",
  prescriptionpdfUrl: "https://res.cloudinary.com/dqpruenbu/image/upload/yash_medwire_dev/prescription_pdfs/"
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
