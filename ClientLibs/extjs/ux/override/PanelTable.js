/**
 * @Description:
 * @author nan
 * @date 2023/11/21
 */

Ext.define('Ext.ux.override.Table', {
    override: 'Ext.panel.Table',
    constructor: function () {
        var me = this;
        me.callParent(arguments);
        //添加滚动条控制
        me.on({
            afterlayout: function () {
                var view = this.getView();
                view.el.setScrollTop(view?.scrollData?.top);
            }
        });
    }
});
