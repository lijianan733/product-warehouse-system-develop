/**
 * @Description:
 * @author nan
 * @date 2023/4/19
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.mrpprocessrelationship.store.MrpProcessRelationshipStore',
    'CGP.mmaterialprocess.character.config.Config',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessManufactureInfoGridCombo',
    'CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessCharacterRelationshipGridCombo'
])
Ext.onReady(function () {
    var store = Ext.create('CGP.mmaterialprocess.character.mrpprocessrelationship.store.MrpProcessRelationshipStore');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('生产中心和工序的关联关系'),
        block: 'mmaterialprocess/character/mrpprocessrelationship',
        editPage: 'edit.html',
        gridCfg: {
            store: store,
            frame: false,
            columns: [
                {
                    dataIndex: '_id',
                    width: 150,
                    text: i18n.getKey('id')
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                    width: 250,
                },
                {
                    xtype: 'uxarraycolumnv2',
                    dataIndex: 'manufactureCenters',
                    text: i18n.getKey('生产中心'),
                    width: 250,
                    renderer: function (value, mate, record) {
                        return value.name;
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'processCharacterRelationship',
                    text: i18n.getKey('工序特征关联信息'),
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        return '<a href="#">' + value._id + '</a>';
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'processcharacterrelationshippage',
                            url: path + 'partials/mmaterialprocess/character/processcharacterrelationship/main.html?_id=' + value._id,
                            title: i18n.getKey('工序特征关联关系'),
                            refresh: true
                        })
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'processManufactureInfo',
                    text: i18n.getKey('工序生产相关信息'),
                    width: 250,
                    flex: 1,
                    getDisplayName: function (value, metaData, record) {
                        return '<a href="#">' + value._id + '</a>';
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'processmanufactureinfopage',
                            url: path + 'partials/mmaterialprocess/character/processmanufactureinfo/main.html?_id=' + value._id,
                            title: i18n.getKey('工序生产相关信息'),
                            refresh: true
                        })
                    }
                },
            ]
        },
        // 查询输入框
        filterCfg: {
            items: [
                {
                    xtype: 'numberfield',
                    name: '_id',
                    hideTrigger: true,
                    isLike: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description',
                },
                {
                    xtype: 'process_manufacture_info_grid_combo',
                    name: 'processManufactureInfo._id',
                    itemId: 'processManufactureInfo',
                    valueType: 'id',//recordData,idReference,id为可选的值类型
                    fieldLabel: i18n.getKey('工序生产相关信息'),
                    allowBlank: true,
                    isNumber: true,
                    isLike: false,
                    diyGetValue: function () {
                        var me = this;
                        return me.getArrayValue();
                    }
                },
                {
                    xtype: 'process_character_relationship_grid_combo',
                    name: 'processCharacterRelationship._id',
                    itemId: 'processCharacterRelationship',
                    fieldLabel: i18n.getKey('工序特征关联关系'),
                    valueType: 'id',//recordData,idReference,id为可选的值类型,
                    allowBlank: true,
                    isNumber: true,
                    isLike: false,
                    diyGetValue: function () {
                        var me = this;
                        return me.getArrayValue();
                    }
                },
            ]
        }
    });
});

