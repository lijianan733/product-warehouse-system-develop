/**
 * @author nan
 * @date 2025/6/24
 * @description TODO
 */
Ext.Loader.syncRequire([
    'CGP.language.store.CodeStore'
])
Ext.define('CGP.font.view.FontGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.font_grid_combo',
    editable: false,
    fieldLabel: i18n.getKey('font'),
    displayField: 'fontFamily',
    valueField: 'fontFamily',
    msgTarget: 'side',
    allowBlank: true,
    matchFieldWidth: true,
    haveReset: true,
    filterCfg: {
        height: 80,
        layout: {
            type: 'column',
            columns: 1
        },
        fieldDefaults: {
            labelAlign: 'right',
            layout: 'anchor',
            style: 'margin-right:20px; margin-top : 5px;',
            width: 350
        },
        items: [
            {
                name: 'fontFamily',
                xtype: 'textfield',
                hideTrigger: true,
                fieldLabel: i18n.getKey('fontFamily'),
                itemId: 'fontFamily'
            }
        ]
    },
    initComponent: function () {
        var me = this;
        me.store = me.store || Ext.create('CGP.font.store.FontStore', {});
        me.gridCfg = Ext.Object.merge({
            height: 350,
            columns: [{
                text: i18n.getKey('fontFamily'),
                dataIndex: 'fontFamily',
                flex: 1,
            }],
            bbar: Ext.create('Ext.PagingToolbar', {
                store: me.store,
                displayInfo: false,
            })
        }, me.gridCfg);
        me.callParent();

    },
    diySetValue: function (data) {
        var me = this;
        me.setValue({
            fontFamily: data
        });
    },
    diyGetValue: function () {
        var me = this;
        return me.getRawValue();
    }
})