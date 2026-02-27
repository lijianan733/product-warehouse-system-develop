/**
 * @Description:
 * @author nan
 * @date 2023/9/11
 */
Ext.define('Ext.ux.layout.UxMultiBoundList', {
    extend: 'Ext.layout.component.BoundList',
    alias: 'layout.uxmultiboundlist',
    type: 'component',
    publishInnerHeight: function (ownerContext, height) {
        var toolbar = ownerContext.toolbarContext,
            toolbarHeight = 0;
        if (toolbar) {
            toolbarHeight = toolbar.getProp('height');
        }
        if (toolbarHeight === undefined) {
            this.done = false;
        } else {
            var bottom_bar_Height = 0;
            if (ownerContext.target.pickerField.multiSelect) {
                bottom_bar_Height = 30;
            }
            ownerContext.listContext.setHeight(height - ownerContext.getFrameInfo().height - toolbarHeight - bottom_bar_Height);
        }
    },
});