sap.ui.define([
 "sap/ui/core/mvc/Controller",
        
  ], (Controller) => {
            "use strict";
               return Controller.extend("anteric.info.i18nf.controller.View1", {
             onInit() {
             sap.ui.getCore().getMessageManager().registerObject(this.getView(), true);
            
        },onLiveValidate: function (oEvent) {

    var oInput = oEvent.getSource();
    var sValue = oInput.getValue();
    var sId = oInput.getId();

    oInput.setValueState("None");

    // First Name
    if (sId.includes("firstName")) {
        if (!/^[A-Za-z]*$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Only alphabets allowed");
        }
    }

    // Zipcode
    if (sId.includes("zipCode")) {
        if (!/^[0-9]{0,6}$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Only 6 digits allowed");
        }
    }

    // Mobile
    if (sId.includes("mobile")) {
        if (!/^[0-9]{0,10}$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Only 10 digits allowed");
        }
    }

    // Email
    if (sId.includes("email")) {
        if (sValue && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Enter valid email");
        }
    
} if (sId.includes("dob")) {
        if (!sValue) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Select Date of Birth");
        }
    }

    // Salary
    if (sId.includes("salary")) {
        if (!/^\d*\.?\d*$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Enter valid salary");
        }
    }

    // Currency (3 uppercase letters like INR, USD)
    if (sId.includes("currency")) {
        if (!/^[A-Z]{0,3}$/.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Enter 3 letter currency code (Ex: INR)");
        
    }
    }}

                                                
    });
                                                
});