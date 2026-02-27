Ext.define('Ext.ux.form.action.Load', {
    extend: 'Ext.form.action.Action',
    alias: 'formaction.uxload',

    type: 'load',

    callbackcount: 0,

    /**
     * @private
     */
    run: function () {
        var me = this;
        me.mask = me.form.owner.setLoading(true);
        Ext.Array.forEach(me.form.model, function (m) {
            var model = Ext.ModelManager.getModel(m),
                r = me.form.owner.queryParam.split('&'),
                p = r.length > 1 ? Ext.encode(me.getParams()) : me.getParams()[r];
            model.load(p, {
                callback: me.onCallback
                , scope: this
            });
        }, me);
    },

    /**
     * @private
     */
    onCallback: function (m, operation, s) {
        var me = this;
        me.callbackcount++;
        if (me.callbackcount == me.form.model.length)
            me.mask.hide();
        if (s) {
            me.form.clearInvalid();
            me.form.loadModel(m);
            me.form.afterAction(me, true);
            me.form.owner.toEditMode();
        } else {
            this.failureType = Ext.form.action.Action.LOAD_FAILURE;
            me.form.afterAction(me, false);
            var msg = Ext.ux.util.getMsg(operation);
            if (operation.error.status != 401) {
                if (msg) Ext.ux.util.prompt("Error:<br/>" + msg);
            }
        }
    }
});