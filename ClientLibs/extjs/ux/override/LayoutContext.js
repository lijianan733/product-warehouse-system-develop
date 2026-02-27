/**
 * Created by nan on 2020/7/22.
 * 重写布局控制类里面run主控制方法
 * 取消掉watchDog属性，使不限制它既是layout的数量，
 */
Ext.define('Ext.ux.override.LayoutContext', {
    override: 'Ext.layout.Context',

    /*    callLayout: function (layout, methodName) {
            this.currentLayout = layout;
            //处理Ext.Msg.alert中显示文本不全的bug,目前先这么处理,也不会影响重新布局
            if (layout.owner.lastBox) {
                var height = layout.owner.getHeight();
                if (layout.owner.lastBox.height != height) {
                    /!*
                                    console.log(layout.owner.xtype);
                    *!/
                    /!* layout.owner.el.dom.setAttribute('height', height + 'px');*!/
                }
            }
            layout[methodName](this.getCmp(layout.owner));
        },*/
    run: function () {
        var me = this,
            flushed = false;/*,
            watchDog = 100;*/
        me.flushInvalidates();
        me.state = 1;
        me.totalCount = me.layoutQueue.getCount();
        me.flush();
        while ((me.remainingLayouts || me.invalidQueue.length)/* && watchDog--*/) {
            if (me.invalidQueue.length) {
                me.flushInvalidates();
            }
            if (me.runCycle()) {
                flushed = false;
            } else if (!flushed) {
                me.flush();
                flushed = true;
                me.flushLayouts('completionQueue', 'completeLayout');
            } else if (!me.invalidQueue.length) {
                me.state = 2;
                break;
            }
            if (!(me.remainingLayouts || me.invalidQueue.length)) {
                me.flush();
                me.flushLayouts('completionQueue', 'completeLayout');
                me.flushLayouts('finalizeQueue', 'finalizeLayout');
            }
        }
        return me.runComplete();
    },


    /*    runCycle: function () {
            var me = this,
                layouts = me.layoutQueue.clear(),
                length = layouts.length,
                i;

            ++me.cycleCount;


            me.progressCount = 0;

            for (i = 0; i < length; ++i) {
                me.currentLayout = layouts[i]
                console.log(me.currentLayout.owner.id);
                me.runLayout(me.currentLayout);
                console.log(me.currentLayout.ownerContext.props.width, me.currentLayout.ownerContext.props.height);
            }

            me.currentLayout = null;

            return me.progressCount > 0;
        },*/

})

