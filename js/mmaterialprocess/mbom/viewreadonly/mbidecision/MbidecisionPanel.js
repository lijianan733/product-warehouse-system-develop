/**
 * Created by nan on 2019/4/10.
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.MbidecisionPanel', {
    extend: 'Ext.panel.Panel',
    layout: 'border',
    requires: ['CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeModel', 'CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.config.Config'],
    defaults: {
        split: true,
        hideCollapseTool: true
    },
    itemId: 'bomItemDecisionTree',
    title: i18n.getKey('bomItem') + i18n.getKey('decision') + i18n.getKey('tree'),
    initComponent: function () {
        var me = this;
        var centerPanel = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.CenterPanel', {
            region: 'center',
            materialId: me.materialId,
            flex: '1'
        });
        var treePanel = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.TreePanel', {
            region: 'west',
            width: 350,
            materialId: me.materialId,
            centerPanel: centerPanel
        });
        me.items = [treePanel, centerPanel];
        me.callParent();
    },
    refreshData: function () {
        var me = this;
        return true;
    }
})
