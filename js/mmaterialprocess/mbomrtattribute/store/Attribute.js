Ext.define("CGP.mmaterialprocess.mbomrtattribute.store.Attribute",{

    extend : 'Ext.data.Store',
    requires : ['CGP.mmaterialprocess.mbomrtattribute.model.Attribute'],

    model : 'CGP.mmaterialprocess.mbomrtattribute.model.Attribute',
    proxy:{
        type:'uxrest',
        url: mBomApiPath + 'api/rtAttributeDefs/',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});