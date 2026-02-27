/**
 * @Description:
 * @author nan
 * @date 2024/2/29
 */
Ext.Loader.syncRequire([])
Ext.define('CGP.materialmvt.view.RelateConfigTab', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.relate_config_tab',
    mmvtId: '',
    title: null,
    initComponent: function () {
        var me = this;
        me.id = `relateConfigTab_${me.mmvtId}`;
        me.title = `MMVT(${me.mmvtId})相关配置`;
        me.callParent();
    }
})
