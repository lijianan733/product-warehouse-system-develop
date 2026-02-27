Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.MaterialOnlyType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    nodeParam: '_id',
    pageSize: 25,
    root: {
        _id: 'root',
        name: ''
    },
    autoLoad: true,
    autoSync: false,
    fields: [
        {
            name: '_id',
            type: 'string'
        },{
            name: 'id',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'parentId',
            type: 'string'
        },{
            name: 'leaf',
            type: 'boolean'
        },{
            name: 'isLeaf',
            type: 'boolean',
            convert: function location(v, record){
                return record.data.leaf;
            }
        },{
            name: 'category',
            type: 'string'
        },{
            name: 'clazz',
            type: 'string'
        },{
            name: 'type',
            type: 'string',
            convert: function(value,record){
                var clazz = record.get('clazz');
                if(!Ext.isEmpty(clazz)){
                    if(clazz == 'com.qpp.cgp.domain.bom.MaterialType'){
                        return 'MaterialType'
                    }else if(clazz == 'com.qpp.cgp.domain.bom.MaterialSpu'){
                        return 'MaterialSpu'
                    }
                }else{
                    return value;
                }
            }
        },
        {
            name: 'displayType',
            type: 'string',
            convert: function(value,record){
                var clazz = record.get('clazz');
                if(clazz == 'com.qpp.cgp.domain.bom.MaterialType'){
                    return 'SMT'
                }else if(clazz == 'com.qpp.cgp.domain.bom.MaterialSpu'){
                    return 'SMU'
                }
            }
        }

    ],
    proxy: {
        type: 'treerest',
        url: adminPath + 'api/materials/{id}/childNodes',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        },
        extraParams: {
            filter: Ext.JSON.encode([
                {
                    name: 'clazz',
                    type: 'string',
                    value: "com.qpp.cgp.domain.bom.MaterialType"
                }
            ])
        }
    },
    params: null,
    constructor: function (config) {
        var me = this;
      /*  if (config && config.params) {
            me.proxy.extraParams = config.params;
        }*/
        this.callParent(arguments);
    }
})
