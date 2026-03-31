sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function(Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("project1.controller.View1", {

        onInit: function() {
        },

        onShowImage: function() {
            var oImage = this.byId("myImage");
            var oButton = this.byId("btnShowImage");

            oImage.setSrc(sap.ui.require.toUrl("project1/images/vd and rush.jpg"));
            oImage.setVisible(true);
            oImage.addStyleClass("myColoredImage");
            oButton.setVisible(false);
        },

        onSubmitForm: function() {
            MessageToast.show("Submitted successfully!");
            this._clearForm();
        },

        onDeleteForm: function() {
            MessageBox.confirm("Are you sure you want to delete?", {
                title: "Confirm Delete",
                actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                onClose: function(oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        this._clearForm();
                        MessageToast.show("Form deleted successfully!");
                    }
                }.bind(this)
            });
        },

        _clearForm: function() {
            this.byId("inputName").setValue("");
            this.byId("inputEmail").setValue("");
            this.byId("inputPhone").setValue("");
            this.byId("inputAddress").setValue("");
            this.byId("inputCity").setValue("");
            this.byId("inputSignature").setValue("");
        },

        onNavBack: function() {
            MessageToast.show("Back button clicked");
            window.history.go(-1);
        }

    });
});