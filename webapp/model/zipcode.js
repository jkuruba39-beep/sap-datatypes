sap.ui.define([
    "sap/ui/model/SimpleType",
    "sap/ui/model/ValidateException"
], function (SimpleType, ValidateException) {
    "use strict";

    return SimpleType.extend("anteric.info.i18nf.models.zipCode", {
      
        formatValue: function (oValue) {
            return oValue;
        },

      
    
        parseValue: function (oValue) {
            return oValue;
        },

        /**
         * Validate value against our custom rule:
         * - Must be exactly 6 digits
         */
        validateValue: function (oValue) {
            const pattern = /^[0-9]{6}$/;

            if (typeof oValue !== "string" || !pattern.test(oValue)) {
                throw new ValidateException("Please enter a valid 6-digit Zip Code.");
            }
        }
    });
});
