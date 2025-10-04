sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
  ],
  function (Controller, UIComponent, JSONModel, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("com.esegura.pe.demo.controller.Main", {
      onInit: function () {
        const oRouter = UIComponent.getRouterFor(this);
        oRouter
          .getRoute("RouteMain")
          .attachPatternMatched(this._onObjectMatch, this);
      },

      _onObjectMatch: function (oEvent) {
        this.listProducts(); 
      },

      listProducts: function () {
        const oService = this.getOwnerComponent().getModel("oDataService");
        const oModel = new JSONModel();
        const uri = "/Products";

        const panelProducts = this.getView().byId("panelProductsTest");

        oService.read(uri, {
          success: function (oData, oResponse) {
            console.log("oData Products", oData);
            oModel.setData(oData.results);

            panelProducts.setHeaderText(
              `Products (${oData.results.length})`
            );
          },
          error: function (oError) {
            console.log("oError", oError);
          },
        });

        this.getView().setModel(oModel, "oDataProducts");
      },

      onGoToDetail: function (oEvent) {
        const oBindingContext = oEvent.getSource().getBindingContext("oDataProducts");
        const sPath = oBindingContext.getPath();
        const selectedPath = oBindingContext.getProperty(sPath);
        const oRouter = UIComponent.getRouterFor(this);

        oRouter.navTo("RouteDetailById", {
          idProduct: window.encodeURIComponent(selectedPath.Id),
        });
      },

      // onGoToDetailEmpty: function () {
      //   const oRouter = UIComponent.getRouterFor(this);
      //   oRouter.navTo("RouteDetailEmpty");
      // },

      // onGoToDetailPath: function (oEvent) {
      //   const oBindingContext = oEvent.getSource().getBindingContext("oDataProducts");
      //   const sPath = oBindingContext.getPath();
      //   const selectedPath = oBindingContext.getProperty(sPath);
      //   const oRouter = sap.ui.core.UIComponent.getRouterFor(this);

      //   oRouter.navTo("RouteDetail", {
      //     detailPath: window.encodeURIComponent(JSON.stringify(selectedPath)),
      //   });
      // },



    });
  }
);