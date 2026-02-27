/**
 * @Description:
 * @author nan
 * @date 2023/11/2
 */
Ext.Loader.syncRequire([
    'CGP.language.store.CodeStore'
])
Ext.define('CGP.language.view.LanguageCodeGridCombo', {
    extend: 'Ext.form.field.GridComboBox',
    alias: 'widget.language_code_gridcombo',
    fieldLabel: i18n.getKey('业务类型'),
    name: 'businessLibName',
    itemId: 'businessLibName',
    editable: false,
    allowBlank: false,
    valueField: 'code',
    displayField: 'code',
    pageSize: 25,
    matchFieldWidth: false,
    diySetValue: function (data) {
        var me = this;
        me.setValue({
            code: data
        });
    },
    diyGetValue: function (data) {
        return this.getSubmitValue()[0];
    },
    initComponent: function () {
        var me = this;
        var LanguageStore = Ext.create('CGP.language.store.CodeStore');
        me.store = LanguageStore;
        me.gridCfg = {
            height: 350,
            width: 350,
            columns: [
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    flex: 1,
                }, {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    xtype: 'gridcolumn',
                    flex: 1,
                }],
            bbar: {
                xtype: 'pagingtoolbar',
                store: LanguageStore,
            }
        };
        me.callParent();
    }
})