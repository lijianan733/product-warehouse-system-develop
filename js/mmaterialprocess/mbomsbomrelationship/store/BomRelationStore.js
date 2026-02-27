Ext.define("CGP.mmaterialprocess.mbomsbomrelationship.model.BomRelationStore",{
    extend : 'Ext.data.Store',
    model : 'CGP.mmaterialprocess.mbomsbomrelationship.model.BomRelationModel',
    proxy:{
        type:'uxrest',
        url:apiPath + 'api/admin/runtimeType/attributes',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true,
    constructor: function(config){
        this.proxy.url = apiPath + 'api/eds/materials/bomTree/'+config.mmtId+'/children';
        this.callParent(arguments);
    }
});