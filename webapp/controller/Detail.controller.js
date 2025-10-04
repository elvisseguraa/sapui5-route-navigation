sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
  ],
  function (Controller, History, UIComponent, JSONModel, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.esegura.pe.demo.controller.Detail", {

      onInit: function () {
        const oRouter = UIComponent.getRouterFor(this);
        oRouter
          .getRoute("RouteDetailById")
          .attachPatternMatched(this._onObjectMatch, this);
      },

      _onObjectMatch: function (oEvent) {

        // const record = JSON.parse(
        //   window.decodeURIComponent(oEvent.getParameter("arguments").idProduct)
        // );
        const record =
          window.decodeURIComponent(oEvent.getParameter("arguments").idProduct);
        console.log(record);
        this.getProduct(record);
      },

      getProduct: function (id) {
        const oService = this.getOwnerComponent().getModel("oDataService");
        const oModel = new JSONModel();
        const uri = `/Products('${ id }')`;

        oService.read(uri, {
          success: function (oData, oResponse) {
            console.log("oData Product", oData);
            if (oData == null || oData == undefined) {
              this.goToBack();
            }
            oModel.setData(oData);

          }.bind(this),
          error: function (oError) {
            console.log("oError", oError);
            this.goToBack();
          }.bind(this),
        });

        this.getView().setModel(oModel, "oDataProduct");
      },

      onNavBack: function () {
        const oHistory = History.getInstance();
        const sPreviousHash = oHistory.getPreviousHash();

        if (sPreviousHash != undefined) {
          window.history.go(-1);
        } else {
          this.goToBack();
        }
      },

      goToBack: function name() {
        const oRouter = UIComponent.getRouterFor(this);
          oRouter.navTo("RouteMain", {});
          // oRouter.navTo("RouteMain", {}, true);
      },

    });
  }
);