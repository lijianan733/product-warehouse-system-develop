/**
 * @Description:
 * @author nan
 * @date 2023/4/20
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacterrelationship.store.ProcessCharacterRelationshipStore'
])
Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessCharacterRelationshipGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.process_character_relationship_grid_combo',
    displayField: 'description',
    name: 'processCharacterRelationship',
    fieldLabel: i18n.getKey('工序特征关联关系'),
    valueField: '_id',
    allowBlank: false,
    matchFieldWidth: false,
    editable: false,
    queryMode: 'local',
    valueType: 'recordData',//recordData,idReference,id为可选的值类型
    filterCfg: {
        layout: {
            type: 'column',
            columns: 2
        },
        defaults: {
            labelAlign: 'right',
            width: 200,
            margin: 5,
            labelWidth: 50
        },
        items: [
            {
                xtype: 'numberfield',
                name: '_id',
                isLike: false,
                hideTrigger: true,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id',
            },
            {
                xtype: 'textfield',
                name: 'description',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            },
        ]
    },
    gotoConfigHandler: function () {
        var me = this;
        var id = me.getSubmitValue()[0];
        JSOpen({
            id: 'processcharacterrelationshippage',
            url: path + 'partials/mmaterialprocess/character/processcharacterrelationship/main.html?_id=' + id,
            title: i18n.getKey('工序特征关联关系'),
            refresh: true
        })
    },
    diySetValue: function (data) {
        var me = this;
        me.setInitialValue([data._id]);
    },
    diyGetValue:function (){
        return this.getArrayValue();
    },
    initComponent: function () {
        var me = this;
        var processCharacterRelationshipStore =
            Ext.create('CGP.mmaterialprocess.character.processcharacterrelationship.store.ProcessCharacterRelationshipStore', {});
        me.store = processCharacterRelationshipStore;
        me.gridCfg = {
            store: processCharacterRelationshipStore,
            height: 420,
            width: 450,
            columns: [
                {
                    xtype: 'rownumberer',
                    tdCls: 'vertical-center'
                },
                {
                    text: i18n.getKey('id'),
                    width: 80,
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('description'),
                    width: 200,
                    flex: 1,
                    dataIndex: 'description'
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: processCharacterRelationshipStore,
            }
        };
        me.callParent();
    },
})
