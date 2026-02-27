/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacter.controller.Controller',
    'CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCharacterTab'
])
Ext.onReady(function () {
    var controller = Ext.create("CGP.mmaterialprocess.character.processcharacter.controller.Controller");
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'processcharactertab',
                itemId: 'processCharacterTab',
                header: false,
                title: i18n.getKey('process') + i18n.getKey('character')
            }
        ]
    })
});

