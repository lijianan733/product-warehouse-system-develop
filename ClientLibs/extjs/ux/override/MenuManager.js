/**
 * Created by nan on 2021/11/18.
 * 为菜单补全其对滚动条事件的监听
 */
Ext.define('Ext.ux.override.MenuManager', {
    override: 'Ext.menu.Manager',
    onHide: function (m) {
        var me = this,
            active = me.active;
        active.remove(m);
        if (active.length < 1) {
            Ext.getDoc().un('mousedown', me.onMouseDown, me);
            me.attached = false;
        }
        //隐藏后就删除对滚动事件的监听
        var doc = Ext.getDoc();
        var hideIf = me.hideIf;
        doc.un('mousewheel', hideIf, m);
    },
    onShow: function (m) {
        var me = this,
            active = me.active,
            attached = me.attached;

        me.lastShow = new Date();
        active.add(m);
        if (!attached) {
            Ext.getDoc().on('mousedown', me.onMouseDown, me, {
                // On IE we have issues with the menu stealing focus at certain points
                // during the head, so give it a short buffer
                buffer: Ext.isIE9m ? 10 : undefined
            });
            me.attached = true;
        }
        m.toFront();

        //显示时就添加滚动事件的监听
        var doc = Ext.getDoc();
        var hideIf = me.hideIf;
        doc.on('mousewheel', hideIf, m);

    },
    /**
     * 判断是否需要隐藏菜单
     * @param e
     */
    hideIf: function (e) {
      /*  之前的功能是因为，外围滚动条滚动时，菜单还显示在原来位置
      var me = this;
        if (!me.isDestroyed && !e.within(me.bodyEl, false, true) && !e.within(me.el, false, true)) {
            me.hide();
        }*/
    },
})

