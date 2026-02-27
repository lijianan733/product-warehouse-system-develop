Ext.onReady(function () {
    var techId = JSGetQueryString('techId');
    var techBlockId = JSGetQueryString('techBlockId');
    var techType = JSGetQueryString('techType');
    var editOrNew = JSGetQueryString('editOrNew');
   /* var preTechStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
        autoLoad: false
    });
    var postTechStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
        autoLoad: false
    });*/
    var infoForm = Ext.create('CGP.mmaterialprocess.technology.view.techblock.EditForm', {
        techId: techId,
 /*       preTechStore: preTechStore,
        postTechStore: postTechStore,*/
        techBlockId: techBlockId,
        techType: techType,
        editOrNew: editOrNew
    });
    var page = Ext.create('Ext.Viewport', {
        layout: 'border',
        header: false,
        items: [infoForm]
    });
});

