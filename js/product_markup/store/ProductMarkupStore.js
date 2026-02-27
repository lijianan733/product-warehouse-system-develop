/*
* Created by nan on 2025/05/1
*/
Ext.define("CGP.product_markup.store.ProductMarkupStore",{
	extend : 'Ext.data.Store',
	requires : ['CGP.product_markup.model.ProductMarkupModel'],
	model : 'CGP.product_markup.model.ProductMarkupModel',
	remoteSort: false,
	pageSize:25,
	proxy:{
		type:'uxrest',
		url:adminPath + 'api/productMarkupConfigs',
		reader:{
			type:'json',
			root:'data.content'
		}
	},
	sorters: {property: '_id', direction: 'DESC'},
	autoLoad:true
});