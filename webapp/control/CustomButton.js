sap.ui.define([
  "sap/ui/core/Control",
  "sap/m/Button"
], function (Control, Button) {
  "use strict";

  return Control.extend("customcontrols.control.CustomButton", {

    metadata: {
      properties: {
        text: { type: "string", defaultValue: "Click Me" }
      },
      events: {
        press: {}
      }
    },

    init: function () {
      this._oButton = new Button({
        press: this._onPress.bind(this)
      });
    },

    _onPress: function () {
      this.firePress();
    },

    setText: function (sText) {
      this.setProperty("text", sText, true);
      this._oButton.setText(sText);
    },

    renderer: function (oRM, oControl) {
      oRM.openStart("div", oControl);
      oRM.openEnd();

      oControl._oButton.setText(oControl.getText());
      oRM.renderControl(oControl._oButton);

      oRM.close("div");
    }
  });
});
