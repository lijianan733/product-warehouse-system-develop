/**
 * @Description:由于渲染逻辑中，JSAutoWordWrapStr写的html字符串不在渲染计算循环里面，导致界面渲染时，高度错误，
 * 现在用一组件返回，组件是会进入渲染计算循环中，所以高度是正确的，
 * 有固定高度的grid,还可以用JSAutoWordWrapStr,因为不依赖变化后的高度
 * 高度根据内容自动变化的，就必须用该组件
 * @author nan
 * @date 2023/5/12
 */
Ext.define('Ext.ux.grid.column.AutoBreadWordColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: 'widget.auto_bread_word_column',
    initComponent: function () {
        var me = this;
        var oldRender = me.renderer;
        me.renderer = function (value, metadata, record) {
            var returnStr = oldRender ? oldRender(...arguments) : value;
            return {
                xtype: 'component',
                componentCls: 'auto-word-wrap-str',
                html: returnStr
            }
        }
        me.callParent();
    }
})
