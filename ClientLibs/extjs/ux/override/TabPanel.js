/**
 * Created by nan on 2020/7/13.
 */
Ext.define('Ext.ux.override.TabPanel', {
    override: 'Ext.tab.Panel',
    canAddNewPanel: false,//是否有添加panel的按钮，默认没有
    newPanelConfig: null,//添加按钮的处理操作
    addNewPanelButton: null,//该添加按钮的实例
    constructor: function (config) {
        var me = this;
        me.addNewPanelButton = Ext.widget('button', {
            iconCls: 'icon_tab_add',
            style: {
                border: '0px',
                backgroundColor: '#157fcc !important',
                backgroundImage: '-webkit-linear-gradient(top,#157fcc,#157fcc 50%,#157fcc 51%,#157fcc)'
            },
            width: 30,
            height: 30,
            handler: function (btn, e) {
                var tab = btn.ownerCt.ownerCt;
                var newPanelConfig = Ext.Object.merge({
                    xtype: 'panel',
                    title: 'panel_' + (me.items.items.length + 1),
                    closable: true
                }, tab.newPanelConfig);
                var panel = tab.insert(newPanelConfig);
                tab.setActiveTab(panel);
            }
        });
        me.callParent(arguments);
        me.on('afterrender', function (tab) {
            if (tab.canAddNewPanel) {
                tab.tabBar.insert(tab.length, me.addNewPanelButton);
            }
        });
    }
});

