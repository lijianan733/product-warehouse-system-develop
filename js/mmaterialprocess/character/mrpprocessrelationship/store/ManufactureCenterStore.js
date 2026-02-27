Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.store.ManufactureCenterStore', {
    extend: 'Ext.data.Store',
    requires: ['CGP.mmaterialprocess.character.mrpprocessrelationship.model.ManufactureCenterModel'],
    model: 'CGP.mmaterialprocess.character.mrpprocessrelationship.model.ManufactureCenterModel',
    remoteSort: true,
    sorters: [{
        property: '_id',
        direction: 'DESC'
    }],
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: mccsPath + 'api/manufactureCenter',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});