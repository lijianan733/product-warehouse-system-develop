/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.config.Config',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.model.MrpProcessRelationshipModel',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.store.ManufactureCenterStore',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessManufactureInfoGridCombo',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessCharacterRelationshipGridCombo'
])
Ext.onReady(function () {
    var manufactureCenterStore = Ext.create('CGP.mmaterialprocess.character.mrpprocessrelationship.store.ManufactureCenterStore');
    var page = Ext.widget({
        xtype: 'uxeditpage',
        i18nblock: i18n.getKey('生产中心和工序的关联关系'),
        block: 'mmaterialprocess/character/mrpprocessrelationship',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.character.mrpprocessrelationship.model.MrpProcessRelationshipModel',
            remoteCfg: false,
            defaults: {
                margin: '5 25 10 25'
            },
            layout: 'vbox',
            useForEach: true,
            items: [
                {
                    xtype: 'textfield',
                    hidden: true,
                    allowBlank: true,
                    name: '_id'
                },
                {
                    xtype: 'textarea',
                    name: 'description',
                    itemId: 'description',
                    height: 80,
                    fieldLabel: i18n.getKey('description')
                },
                {
                    xtype: 'multicombobox',
                    allowBlank: false,
                    editable: false,
                    name: 'manufactureCenters',
                    itemId: 'manufactureCenters',
                    fieldLabel: i18n.getKey('生产中心'),
                    displayField: 'name',
                    valueField: '_id',
                    multiSelect: true,
                    queryMode: 'local',
                    store: manufactureCenterStore,
                    diySetValue: function (data) {
                        var me = this;
                        var ids = [];
                        if (data) {
                            data.map(function (item) {
                                ids.push(item._id);
                            });
                        }
                        me.setValue(ids);
                    },
                    diyGetValue: function () {
                        var me = this;
                        var ids = me.getValue();
                        var arr = [];
                        ids.map(function (id) {
                            arr.push({
                                _id: id,
                                clazz: "com.qpp.mccs.domain.manufacture.ManufactureCenter"
                            });
                        });
                        return arr;
                    }
                },
                {
                    xtype: 'process_character_relationship_grid_combo',
                    name: 'processCharacterRelationship',
                    itemId: 'processCharacterRelationship',
                    fieldLabel: i18n.getKey('工序特征关联关系'),
                },
                {
                    xtype: 'process_manufacture_info_grid_combo',
                    name: 'processManufactureInfo',
                    itemId: 'processManufactureInfo',
                    fieldLabel: i18n.getKey('工序生产相关信息'),
                }
            ]
        }
    });
});
