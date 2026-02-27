/*
* Created by nan on 2025/05/1
*/
Ext.define("CGP.product_design_markup.store.ProductDesignMarkupStore",{
	extend : 'Ext.data.Store',
	requires : ['CGP.product_design_markup.model.ProductDesignMarkupModel'],
	model : 'CGP.product_design_markup.model.ProductDesignMarkupModel',
	remoteSort: false,
	pageSize:25,
	proxy:{
		type:'uxrest',
		url:adminPath + 'api/designMethodPriceConfigs',
		reader:{
			type:'json',
			root:'data.content'
		}
	},
	sorters: {property: '_id', direction: 'DESC'},
	autoLoad:true
});