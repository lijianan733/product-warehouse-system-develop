Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.RelationShipStore",{

    extend : 'Ext.data.Store',
    model : 'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.RelationShipModel',
    groupField: 'smtId',
    sorters : [{
        property : 'version',
        direction : 'ASC'
    }],
    proxy:{
        type:'uxrest',
        url:mBomApiPath + 'api/eds/productMaterialsRelationship',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});
