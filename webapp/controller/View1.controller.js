sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("customcontrols.controller.View1", {

    onCustomPress: function () {
      MessageToast.show("Custom Button Pressed!");
    }

  });
});
