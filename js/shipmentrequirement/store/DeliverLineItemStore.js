Ext.define('CGP.shipmentrequirement.store.DeliverLineItemStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.shipmentrequirement.model.DeliverLineItem',

    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/shipmentRequirements',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    pageSize: false,
    params : null,
    autoLoad: true
})