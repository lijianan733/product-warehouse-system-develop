/**
* 给form新增加的用store加载数据的动作
* @class Ext.ux.form.action.StoreLoad
* @extends Ext.form.action.Action
*/
Ext.define('Ext.ux.form.action.StoreLoad', {

    extend: 'Ext.form.action.Action'

    , alias: 'formaction.storeload'

    , type: 'load'

    /**
    * @private
    */
    , run: function () {
        var store = this.form.owner.stores, me = this;

        for (var s in store) {
            if (!store[s].hasListener('load')) {
                store[s].on('load', me.onStoreLoad, me);
            }
            alert(store[s].isLoad);
            //            if (store[s].isLoad) {
            store[s].load();
            //                store[s].isLoad = false;
            //            }
        }
    }

    /**
    * @private
    */
    , onStoreLoad: function (store, records, successful, eOpts) {
        var form = this.form;
        debug(records);
        if (!successful || records.length == 0) {
            this.failureType = Ext.form.action.Action.LOAD_FAILURE;
            form.afterAction(this, false);
            return;
        }
        form.clearInvalid();
        records[0].isCurrentModel = true;
        form.setValuesByModel(records[0]);
        Ext.defer(form.afterAction, 100, form, [this, true, records[0].modelName]);

        //        form.afterAction(this, true, records[0].modelName);
    }




})