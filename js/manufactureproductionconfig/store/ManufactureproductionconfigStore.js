/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.manufactureproductionconfig.model.ManufactureproductionconfigModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/product-locations',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    /*proxy: {
        type: 'pagingmemory',
        data: []
    },
    data: [
        {
            id: '1',
            clazz: 'CGP.manufactureproductionconfig.model.clazz',
            name: '东莞生产基地',
            code: 'PL0001',
            countryCode: 'CN',
            state: '广东',
            city: '东莞',
        },
        {
            id: '2',
            clazz: 'CGP.manufactureproductionconfig.model.clazz',
            name: '美国生产基地',
            code: 'PL0002',
            countryCode: 'US',
            state: '',
            city: '',
        },
        {
            id: '3',
            clazz: 'CGP.manufactureproductionconfig.model.clazz',
            name: '越南生产基地',
            code: 'PL0003',
            countryCode: 'VN',
            state: '',
            city: '',
        },
    ],*/
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})