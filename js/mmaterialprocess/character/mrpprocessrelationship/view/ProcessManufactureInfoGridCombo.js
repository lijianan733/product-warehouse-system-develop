/**
 * @Description:
 * @author nan
 * @date 2023/4/20
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processmanufactureinfo.store.ProcessManufactureInfoStore'
])
Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.view.ProcessManufactureInfoGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.process_manufacture_info_grid_combo',
    displayField: 'description',
    valueField: '_id',
    allowBlank: false,
    matchFieldWidth: false,
    queryMode: 'local',
    editable: false,
    valueType: 'recordData',//recordData,idReference,id为可选的值类型
    filterCfg: {
        layout: {
            type: 'column',
            columns: 2
        },
        fieldDefaults: {
            labelAlign: 'right',
            width: 300,
            margin: 5,
            labelWidth: 100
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
            {
                xtype: 'textfield',
                name: 'mrpCode',
                fieldLabel: i18n.getKey('Mrp系统中工序代码'),
                itemId: 'mrpCode'
            },
            {
                xtype: 'textfield',
                name: 'mrpName',
                fieldLabel: i18n.getKey('Mrp系统中工序名称'),
                itemId: 'mrpName'
            },
        ]
    },
    gotoConfigHandler: function () {
        var me = this;
        var id = me.getSubmitValue()[0];
        JSOpen({
            id: 'processmanufactureinfopage',
            url: path + 'partials/mmaterialprocess/character/processmanufactureinfo/main.html?_id=' + id,
            title: i18n.getKey('工序生产相关信息'),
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
        var processManufactureInfoStore = Ext.create('CGP.mmaterialprocess.character.processmanufactureinfo.store.ProcessManufactureInfoStore', {});
        me.store = processManufactureInfoStore;
        me.gridCfg = {
            store: processManufactureInfoStore,
            height: 420,
            width: 650,
            viewConfig: {
                enableTextSelection: true
            },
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
                    dataIndex: 'description'
                },
                {
                    dataIndex: 'mrpCode',
                    text: i18n.getKey('Mrp系统中工序代码'),
                    width: 150,
                },
                {
                    dataIndex: 'mrpName',
                    text: i18n.getKey('Mrp系统中工序名称'),
                    width: 150,
                    flex: 1
                },
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: processManufactureInfoStore,
            }
        };
        me.callParent();
    },
})
